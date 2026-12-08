import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Shell } from "@/components/site/shell";
import { openingKind } from "@/components/site/sash-slider";
import { WindowStudio } from "@/components/site/window-studio";
import { departments, productSlug, shelfPrice } from "@/data/departments";
import { loadShopCatalogue } from "@/data/load-shop";
import { extrusionFinishes, specialFinishes } from "@/data/windows";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/shop")({
  component: Shop,
});

const shop = departments.find((item) => item.id === "shop") ?? departments[0];

function formatRand(amount: number) {
  const [whole, frac] = amount.toFixed(2).split(".");
  return `R ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}.${frac}`;
}

const pageSize = 48;

const glassTypes = ["Annealed", "Toughened", "Laminated", "Monolithic", "Double glazed", "Low E", "Bullet proof", "Fire rated"];

function glassTraits(name: string) {
  const thickness = Number((name.match(/(\d+(?:\.\d+)?)\s*mm/i) || [])[1] || 0);
  const n = name.toLowerCase();
  const laminated = /laminat|pvb/.test(n);
  const doubleGlazed = /insulated|double glazed/.test(n);
  const toughened = /toughened/.test(n);
  const bullet = /bullet/.test(n);
  const lowE = /low e/.test(n);
  const annealed = /float|stippolite|obscure|pacific/.test(n) && !toughened && !laminated && !doubleGlazed;
  let color = "Clear";
  let tone = 0;
  if (/deep grey|shadow/.test(n)) {
    color = "Dark";
    tone = 9;
  } else if (/silver/.test(n)) {
    color = "Silver";
    tone = 8;
  } else if (/grey|gray/.test(n)) {
    color = "Grey";
    tone = 7;
  } else if (/bronze/.test(n)) {
    color = "Bronze";
    tone = 6;
  } else if (/blue/.test(n)) {
    color = "Blue";
    tone = 5;
  } else if (/green/.test(n)) {
    color = "Green";
    tone = 4;
  } else if (/stippolite|obscure|pacific/.test(n)) {
    color = "Obscure";
    tone = 3;
  } else if (/white|arctic|snow/.test(n)) {
    color = "White";
    tone = 2;
  } else if (lowE) {
    color = "Low E";
    tone = 1;
  }
  return { thickness, laminated, doubleGlazed, toughened, bullet, lowE, annealed, monolithic: !laminated && !doubleGlazed, color, tone };
}

function matchesGlassType(name: string, type: string) {
  const glass = glassTraits(name);
  if (type === "Annealed") return glass.annealed;
  if (type === "Toughened") return glass.toughened;
  if (type === "Laminated") return glass.laminated;
  if (type === "Monolithic") return glass.monolithic;
  if (type === "Double glazed") return glass.doubleGlazed;
  if (type === "Low E") return glass.lowE;
  if (type === "Bullet proof") return glass.bullet;
  if (type === "Fire rated") return /fire|wired|pyro/.test(name.toLowerCase());
  return true;
}

const projectColours = [...extrusionFinishes, ...specialFinishes].flatMap((group) => group.colours);

function shadeHex(hex: string, delta: number) {
  const raw = hex.replace("#", "");
  const parts = [0, 2, 4].map((index) =>
    Math.max(0, Math.min(255, parseInt(raw.slice(index, index + 2), 16) + delta)).toString(16).padStart(2, "0"),
  );
  return `#${parts.join("")}`;
}

const gardenViews = [
  "/photos/hort-entrance.jpg",
  "/photos/hort-path.jpg",
  "/photos/hort-curve.jpg",
  "/photos/hort-pots.jpg",
  "/photos/hort-court.jpg",
  "/photos/hort-slate.jpg",
  "/photos/hort-flags.jpg",
  "/photos/hort-treebed.jpg",
  "/photos/hort-lawn.jpg",
  "/photos/hort-strip.jpg",
  "/photos/hort-turf.jpg",
  "/photos/hort-palm.jpg",
  "/photos/hort-grass.jpg",
  "/photos/hort-tap.jpg",
  "/photos/hort-timer.jpg",
  "/photos/hort-valves.jpg",
];

function gardenFor(src: string) {
  let index = 0;
  for (let i = 0; i < src.length; i += 1) index = (index + src.charCodeAt(i)) % gardenViews.length;
  return gardenViews[index];
}

function paintDrawing(text: string, swatch: string, light: boolean, garden: boolean, patternId: string, photo: string) {
  let next = text
    .replaceAll("#8c6239", swatch)
    .replaceAll("#6d4b2a", shadeHex(swatch, -32))
    .replaceAll("#f7f7f7", light ? "#bdbdbd" : "#f7f7f7");
  if (garden) {
    const box = text.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const vbW = box?.[1] ?? "400";
    const vbH = box?.[2] ?? "400";
    next = next.replace(
      /(<svg[^>]*>)/,
      `$1<defs><pattern id="${patternId}" patternUnits="userSpaceOnUse" width="${vbW}" height="${vbH}"><rect width="${vbW}" height="${vbH}" fill="#d4ebf8"/><image href="${photo}" width="${vbW}" height="${vbH}" preserveAspectRatio="xMidYMid slice"/></pattern></defs>`,
    );
    next = next.replaceAll('fill="#d4ebf8"', `fill="url(#${patternId})"`);
  }
  return next;
}

function CatalogueSlide({ src, colour }: { src: string; colour: string }) {
  const finish = projectColours.find((item) => item.name === colour) ?? projectColours[1];
  const light =
    ("light" in finish && Boolean(finish.light)) ||
    finish.name === "White" ||
    finish.name === "Natural anodised" ||
    finish.name === "Mill finish";
  const patternId = "garden" + src.replace(/[^a-z0-9]/gi, "");
  const box = useRef<HTMLDivElement>(null);
  const [raw, setRaw] = useState("");
  const [pos, setPos] = useState(0.5);

  useEffect(() => {
    let live = true;
    fetch(src)
      .then((response) => response.text())
      .then((text) => {
        if (live) setRaw(text);
      })
      .catch(() => {
        if (live) setRaw("");
      });
    return () => {
      live = false;
    };
  }, [src]);

  function place(clientX: number) {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(0.92, Math.max(0.08, (clientX - rect.left) / rect.width)));
  }

  if (!raw) {
    return <img src={src} alt="" className="w-full bg-paper object-contain" />;
  }

  const photo = gardenFor(src);
  const shut = paintDrawing(raw, finish.swatch, light, false, patternId, photo);
  const open = paintDrawing(raw, finish.swatch, light, true, patternId + "open", photo);

  const drawn = raw.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const ratio = drawn ? `${drawn[1]} / ${drawn[2]}` : "1 / 1";

  return (
    <div
      ref={box}
      className="@container relative w-full overflow-hidden"
      style={{ aspectRatio: ratio, background: light ? "#bdbdbd" : "#f7f7f7" }}
    >
      <div className="absolute inset-0 [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: open }} />
      <div
        className="pointer-events-none absolute inset-0 [&_svg]:h-full [&_svg]:w-full"
        style={{ clipPath: `inset(0 ${(1 - pos) * 100}% 0 0)` }}
        dangerouslySetInnerHTML={{ __html: shut }}
      />
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${pos * 100}%` }} />
      <div
        className="absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-full border border-ink bg-white text-xs font-semibold text-ink shadow"
        style={{ left: `${pos * 100}%` }}
        onPointerDown={(event) => {
          event.stopPropagation();
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) place(event.clientX);
        }}
      >
        ↔
      </div>
    </div>
  );
}

function ColoredDrawing({ src, colour }: { src: string; colour: string }) {
  const finish = projectColours.find((item) => item.name === colour) ?? projectColours[1];
  const light =
    ("light" in finish && Boolean(finish.light)) ||
    finish.name === "White" ||
    finish.name === "Natural anodised" ||
    finish.name === "Mill finish";
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    let live = true;
    fetch(src)
      .then((response) => response.text())
      .then((text) => {
        if (!live) return;
        setMarkup(paintDrawing(text, finish.swatch, light, false, "unused", gardenViews[0]));
      })
      .catch(() => {
        if (live) setMarkup("");
      });
    return () => {
      live = false;
    };
  }, [src, finish.swatch, light]);

  if (!markup) {
    return <img src={src} alt="" className="w-full bg-paper object-contain" />;
  }
  return (
    <div
      className="w-full [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
      style={{ background: light ? "#bdbdbd" : "#f7f7f7" }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

function Shop() {
  const [category, setCategory] = useState("All categories");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [thickness, setThickness] = useState("All");
  const [glassType, setGlassType] = useState("All");
  const [color, setColor] = useState("All");
  const [projectColour, setProjectColour] = useState("Bronze");
  const [specialsOpen, setSpecialsOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<string | null>(null);
  const [groups, setGroups] = useState(shop.groups);
  const [ready, setReady] = useState(false);
  const { items, add } = useCart();
  const hash = useRouterState({ select: (state) => state.location.hash });

  useEffect(() => {
    const slug = hash.replace(/^#/, "");
    const match = shop.groups.find((group) => productSlug(group.title) === slug);
    if (!match) return;
    setCategory(match.title);
    setPage(0);
    setOpen(null);
  }, [hash]);

  useEffect(() => {
    let live = true;
    loadShopCatalogue().then((mod) => {
      if (!live) return;
      setGroups(mod.shopGroups);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  const products = useMemo(() => {
    const rows = groups.flatMap((group) =>
      group.products.map((product) => ({ ...product, category: group.title })),
    );
    const filtered = rows.filter((product) => {
      const inCategory = category === "All categories" || product.category === category;
      const q = query.trim().toLowerCase();
      const matches = !q || product.name.toLowerCase().includes(q) || product.detail.toLowerCase().includes(q);
      if (!inCategory || !matches) return false;
      if (category !== "Glasses") return true;
      const glass = glassTraits(product.name);
      if (thickness !== "All" && glass.thickness !== Number(thickness)) return false;
      if (glassType !== "All" && !matchesGlassType(product.name, glassType)) return false;
      if (color !== "All" && glass.color !== color) return false;
      return true;
    });
    const ranked = [...filtered];
    if (sort === "az") ranked.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "za") ranked.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === "thickness") {
      ranked.sort((a, b) => glassTraits(a.name).thickness - glassTraits(b.name).thickness || a.name.localeCompare(b.name));
    } else if (sort === "color") {
      ranked.sort((a, b) => glassTraits(a.name).tone - glassTraits(b.name).tone || glassTraits(a.name).thickness - glassTraits(b.name).thickness);
    }
    return ranked;
  }, [category, groups, query, sort, thickness, glassType, color]);

  const pages = Math.max(1, Math.ceil(products.length / pageSize));
  const safePage = Math.min(page, pages - 1);
  const visible = products.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const glasses = groups.find((group) => group.title === "Glasses")?.products ?? [];

  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold">Shop</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Prices on hardware are the catalogue prices. Glass, windows and most aluminium profiles stay at R 0.00 until the Starfront list and the mark-up are loaded. Blank profile pictures are still to come.
        </p>
        <form
          className="mt-6 grid gap-3 rounded-lg border border-line bg-card p-3 sm:grid-cols-[1fr_auto]"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="flex gap-2">
            <span className="sr-only">Search products</span>
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(0);
              }}
              placeholder="Search products"
              className="w-full border border-line bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted">
            SORT
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(0);
              }}
              className="border border-line bg-paper px-3 py-2 text-sm font-medium text-ink"
            >
              <option value="featured">Featured</option>
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
              {category === "Glasses" ? (
                <>
                  <option value="thickness">Thickness</option>
                  <option value="color">Colour, clear to dark</option>
                </>
              ) : null}
            </select>
          </label>
        </form>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {["All categories", ...shop.groups.map((group) => group.title)].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setCategory(name);
                setPage(0);
                setOpen(null);
                setThickness("All");
                setGlassType("All");
                setColor("All");
                if (name !== "Glasses") setSort("featured");
              }}
              className={
                "shrink-0 border px-3 py-2 text-sm font-semibold " +
                (category === name ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink")
              }
            >
              {name}
            </button>
          ))}
        </div>
        {category === "Glasses" ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-rose">
              THICKNESS
              <select
                value={thickness}
                onChange={(event) => {
                  setThickness(event.target.value);
                  setPage(0);
                }}
                className="w-full border border-line bg-paper px-3 py-2 text-sm font-medium text-ink"
              >
                <option value="All">All</option>
                {["3", "4", "5", "6", "6.3", "6.38", "6.76", "8", "8.38", "10", "10.38", "12", "12.38", "20", "22", "24", "24.76", "28.76"].map((size) => (
                  <option key={size} value={size}>
                    {size} mm
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-rose">
              TYPE
              <select
                value={glassType}
                onChange={(event) => {
                  setGlassType(event.target.value);
                  setPage(0);
                }}
                className="w-full border border-line bg-paper px-3 py-2 text-sm font-medium text-ink"
              >
                <option value="All">All</option>
                {glassTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold tracking-wide text-rose">
              COLOUR
              <select
                value={color}
                onChange={(event) => {
                  setColor(event.target.value);
                  setPage(0);
                }}
                className="w-full border border-line bg-paper px-3 py-2 text-sm font-medium text-ink"
              >
                <option value="All">All</option>
                {["Clear", "Low E", "White", "Obscure", "Green", "Blue", "Bronze", "Grey", "Silver", "Dark"].map((swatch) => (
                  <option key={swatch}>{swatch}</option>
                ))}
              </select>
            </label>
          </div>
        ) : null}
        {!ready ? (
          <p className="mt-8 text-sm text-muted">Loading the list…</p>
        ) : products.length === 0 ? (
          <p className="mt-8 text-sm text-muted">Nothing in this category matches that search.</p>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="text-sm text-muted">
                Showing {safePage * pageSize + 1}–{Math.min(products.length, safePage * pageSize + visible.length)} of {products.length}
              </p>
              {category === "Doors" || category === "Windows" ? (
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
                    <p className="pb-4 text-sm font-semibold tracking-wide text-rose">Select project colour</p>
                    {extrusionFinishes.flatMap((group) => group.colours).map((item) => {
                      const chosen = projectColour === item.name;
                      const light = item.name === "White" || item.name === "Natural anodised" || item.name === "Mill finish";
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setProjectColour(item.name)}
                          className="flex w-14 flex-col items-center gap-1"
                        >
                          <span
                            className={"h-9 w-9 rounded-full border " + (chosen ? "border-ink ring-2 ring-ink" : light ? "border-line" : "border-transparent")}
                            style={{ background: item.swatch }}
                          />
                          <span className={"text-center text-[10px] font-semibold leading-tight tracking-wide " + (chosen ? "text-rose" : "text-ink")}>
                            {item.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
                    <button
                      type="button"
                      onClick={() => setSpecialsOpen((open) => !open)}
                      className="pb-4 text-sm font-semibold tracking-wide text-rose"
                    >
                      Special colours
                    </button>
                    {["Woodlook Cherry", "Woodlook Mahogany", "Woodlook Walnut", "Gold", "Rose gold"]
                      .map((name) => specialFinishes.flatMap((group) => group.colours).find((item) => item.name === name))
                      .filter((item) => item != null)
                      .map((item) => {
                      const chosen = projectColour === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setProjectColour(item.name)}
                          className="flex w-14 flex-col items-center gap-1"
                        >
                          <span
                            className={"relative h-9 w-9 overflow-hidden rounded-full border " + (chosen ? "border-ink ring-2 ring-ink" : "border-transparent")}
                            style={{ background: "face" in item && item.face ? item.face : item.swatch }}
                          >
                            {item.name === "Rose gold" ? <span className="rose-glint" /> : null}
                          </span>
                          <span className={"text-center text-[10px] font-semibold leading-tight tracking-wide " + (chosen ? "text-rose" : "text-ink")}>
                            {item.name.replace("Woodlook ", "")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {specialsOpen ? (
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-rose/80">Woodlooks, gold and the finer powders. The range above stock.</p>
                      <div className="mt-3 grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-5 lg:grid-cols-8">
                        {specialFinishes.flatMap((group) => group.colours).map((item) => {
                          const chosen = projectColour === item.name;
                          return (
                            <button
                              key={item.name}
                              type="button"
                              onClick={() => setProjectColour(item.name)}
                              className="flex flex-col items-center gap-1.5"
                            >
                              <span
                                className={"relative h-14 w-14 overflow-hidden rounded-full border " + (chosen ? "border-ink ring-2 ring-ink" : item.light ? "border-line" : "border-transparent")}
                                style={{ background: "face" in item && item.face ? item.face : item.swatch }}
                              >
                                {item.name === "Rose gold" ? <span className="rose-glint" /> : null}
                              </span>
                              <span className={"text-center text-[11px] font-semibold leading-tight tracking-wide " + (chosen ? "text-rose" : "text-ink")}>
                                {item.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
            <ul id="shop-grid" className="mt-4 grid scroll-mt-36 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((product, index) => {
                const shown = open === product.name;
                const windowOpen = shown && Boolean(product.window);
                return (
                  <li key={product.name} className={"flex flex-col border border-line bg-card p-3 " + (windowOpen ? "sm:col-span-2 lg:col-span-4" : "")}>
                    {windowOpen ? (
                      <WindowStudio
                        systemId={product.window ?? "casement"}
                        glasses={glasses}
                        image={product.image}
                        colourName={projectColour}
                        onAdd={(name) => add({ name, image: product.image })}
                      />
                    ) : (
                      <>
                        {(() => {
                          const kind = openingKind(product.name);
                          const drawn = product.image.startsWith("/windows/") || product.image.startsWith("/doors/");
                          if (drawn && kind) {
                            return <CatalogueSlide src={product.image} colour={projectColour} />;
                          }
                          if (drawn) {
                            return <ColoredDrawing src={product.image} colour={projectColour} />;
                          }
                          return (
                            <img
                              src={product.image}
                              alt=""
                              loading={index < 4 ? "eager" : "lazy"}
                              decoding="async"
                              className="aspect-square w-full bg-paper object-contain"
                            />
                          );
                        })()}
                        <p className="mt-3 break-words text-sm font-semibold text-rose">{product.name}</p>
                        <p className="mt-1 text-xs text-rose">{product.category}</p>
                        <p className="mt-1 text-sm font-semibold text-rose">
                          {product.category === "Glasses" && product.material
                            ? `${shelfPrice(product)} / m² cut to size`
                            : product.category === "Glasses"
                              ? "Cut to size: price to be confirmed"
                              : product.material
                                ? shelfPrice(product)
                                : "Price to be confirmed"}
                        </p>
                        {product.sheet ? (
                          <p className="mt-1 text-xs font-semibold text-rose">Sheet 2400 × 2000: {formatRand(product.sheet)}</p>
                        ) : null}
                        {shown ? <p className="mt-2 text-sm text-muted">{product.detail}</p> : null}
                      </>
                    )}
                    <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => setOpen(shown ? null : product.name)}
                        className="w-full border border-line px-3 py-2 text-sm font-semibold"
                      >
                        {windowOpen ? "Close" : "View"}
                      </button>
                      <Link
                        to="/contact"
                        search={{ item: product.name }}
                        className="w-full border border-line px-3 py-2 text-center text-sm font-semibold"
                      >
                        Enquire
                      </Link>
                      {windowOpen ? null : (
                        <button
                          type="button"
                          onClick={() => add({ name: product.name, image: product.image })}
                          className="col-span-2 w-full bg-ink px-3 py-2 text-sm font-semibold text-paper"
                        >
                          {items.some((item) => item.name === product.name) ? "Add another" : "Add to basket"}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safePage === 0}
                onClick={() => {
                  setPage(safePage - 1);
                  document.getElementById("shop-grid")?.scrollIntoView({ block: "start" });
                }}
                className="border border-line px-3 py-2 text-sm font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <p className="text-sm text-muted">
                Page {safePage + 1} of {pages}
              </p>
              <button
                type="button"
                disabled={safePage >= pages - 1}
                onClick={() => {
                  setPage(safePage + 1);
                  document.getElementById("shop-grid")?.scrollIntoView({ block: "start" });
                }}
                className="border border-line px-3 py-2 text-sm font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>
    </Shell>
  );
}