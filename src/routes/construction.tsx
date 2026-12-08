import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DepartmentPage } from "@/components/site/department";
import { Shell } from "@/components/site/shell";
import { departments, productSlug } from "@/data/departments";

export const Route = createFileRoute("/construction")({
  component: Construction,
});

const buildingSlug = productSlug("Building, Maintenance & Renovations");
const waterproofSlug = "waterproofing";
const civilSlug = productSlug("Civil and Mechanical Engineering");
const glazingSlug = productSlug("Architectural Glazing");
const horticultureSlug = productSlug("Horticultural Services");
const construction = departments.find((item) => item.id === "construction") ?? departments[0];

function Construction() {
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [slug, setSlug] = useState("");

  useEffect(() => {
    setSlug(hash.replace(/^#/, ""));
  }, [hash]);

  if (slug === buildingSlug) return <BuildingPage />;
  if (slug === civilSlug) return <CivilPage />;
  if (slug === glazingSlug) return <GlazingPage />;
  if (slug === horticultureSlug) return <HorticulturePage />;
  if (isBuildingTrade(slug)) return <TradePage slug={slug} />;
  return <DepartmentPage id="construction" />;
}

function TradePhoto({ images }: { images: string[] }) {
  const frames = images.length > 0 ? images : [];
  const count = frames.length;
  const [lit, setLit] = useState(false);
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [quiet, setQuiet] = useState(false);
  const prev = useRef(0);
  const skip = useRef(false);

  useEffect(() => {
    if (skip.current) {
      skip.current = false;
      prev.current = active;
      return;
    }
    if (prev.current === active) return;
    const from = prev.current;
    prev.current = active;
    setLeaving(from);
    const timer = window.setTimeout(() => {
      setQuiet(true);
      setLeaving(null);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setQuiet(false));
      });
    }, 760);
    return () => window.clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    if (!lit || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const last = Math.min(2, count - 1);
    if (active >= last) return;
    const timer = window.setTimeout(() => {
      setActive((current) => Math.min(current + 1, last));
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [lit, count, active]);

  return (
    <div
      className={lit ? "led-frame is-lit" : "led-frame"}
      onPointerEnter={() => setLit(true)}
      onPointerLeave={() => {
        skip.current = true;
        setLit(false);
        setLeaving(null);
        setActive(0);
      }}
    >
      {frames.map((src, index) => {
        const rel = (index - active + count) % count;
        const exiting = leaving === index;
        let zIndex = 8 - rel;
        let transform = "translate3d(0, 0, 0)";
        let opacity = 1;
        if (exiting) {
          zIndex = 30;
          transform = "translate3d(0, -14%, 0)";
          opacity = 0;
        } else if (rel === 0) {
          zIndex = 20;
        }
        return (
          <img
            key={src + index}
            src={src}
            alt=""
            className={quiet ? "stack-photo is-quiet" : "stack-photo"}
            style={{ zIndex, transform, opacity }}
          />
        );
      })}
    </div>
  );
}

function WorksPage({
  title,
  lede,
  trades,
  children,
}: {
  title: string;
  lede: string;
  trades: { name: string; detail: string; image: string; frames?: string[]; pending?: boolean; link?: string }[];
  children?: ReactNode;
}) {
  return (
    <Shell>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <p className="text-xs font-semibold tracking-widest text-orange">CONSTRUCTION</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{lede}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {trades.map((trade, index) => (
            <li key={trade.name} className="flex flex-col border border-line bg-card">
              {trade.link ? (
                <Link to="/construction" hash={trade.link} className="block text-inherit">
                  <TradePhoto images={trade.frames && trade.frames.length > 0 ? trade.frames : [trade.image]} />
                  <div className="p-4">
                    <p className="text-xs font-semibold tracking-widest text-orange">{String(index + 1).padStart(2, "0")}</p>
                    <h2 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">{trade.name}</h2>
                    <p className="mt-2 text-sm text-muted">{trade.detail}</p>
                  </div>
                </Link>
              ) : (
                <>
                  {trade.pending ? (
                    <div className="led-frame grid place-items-center bg-[#243024]">
                      <p className="px-6 text-center text-sm font-semibold text-white">Photographs to follow</p>
                    </div>
                  ) : (
                    <TradePhoto images={trade.frames && trade.frames.length > 0 ? trade.frames : [trade.image]} />
                  )}
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-semibold tracking-widest text-orange">{String(index + 1).padStart(2, "0")}</p>
                    <h2 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">{trade.name}</h2>
                    <p className="mt-2 text-sm text-muted">{trade.detail}</p>
                  </div>
                </>
              )}
              <div className={trade.link ? "px-4 pb-4" : "px-4 pb-4"}>
                <Link
                  to="/contact"
                  search={{ item: trade.name }}
                  className="inline-flex w-fit border border-line px-3 py-2 text-sm font-semibold"
                >
                  Ask for a price
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      {children}
    </Shell>
  );
}

function buildingProducts() {
  const group = construction.groups.find((item) => productSlug(item.title) === buildingSlug);
  return group?.products ?? [];
}

function isBuildingTrade(slug: string) {
  if (!slug || slug === buildingSlug) return false;
  if (slug === waterproofSlug) return true;
  return buildingProducts().some((item) => productSlug(item.name) === slug && !item.image.startsWith("/photos/wp-"));
}
function BuildingPage() {
  const products = buildingProducts();
  const waterproof = products.filter((item) => item.image.startsWith("/photos/wp-"));
  const rest = products.filter((item) => !item.image.startsWith("/photos/wp-"));
  const roof = rest.findIndex((item) => item.name === "Roofing");
  const tile = {
    name: "Waterproofing",
    detail: "Torch-on, flat roofs, concrete roofs, parapets and roof coatings.",
    image: "/photos/wp-torch-on.jpg",
    frames: waterproof.map((item) => item.image).slice(0, 3),
    link: waterproofSlug,
  };
  const linked = rest.map((item) => ({ ...item, link: productSlug(item.name) }));
  const trades = roof === -1 ? [...linked, tile] : [...linked.slice(0, roof), tile, ...linked.slice(roof)];
  return (
    <WorksPage
      title="Building, maintenance and renovations."
      lede="One builder for the structure and the finish. The work runs from the foundation to the last coat of paint, on new builds and on buildings already standing."
      trades={trades}
    />
  );
}

function TradePage({ slug }: { slug: string }) {
  const products = buildingProducts();
  const title = slug === waterproofSlug ? "Waterproofing" : products.find((item) => productSlug(item.name) === slug)?.name ?? "Construction";
  const items = slug === waterproofSlug ? products.filter((item) => item.image.startsWith("/photos/wp-")) : [];
  return (
    <Shell>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <Link to="/construction" hash={buildingSlug} className="text-xs font-semibold tracking-widest text-orange">
            CONSTRUCTION
          </Link>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl md:text-5xl">{title}</h1>
          {items.length === 0 ? <p className="mt-4 max-w-2xl text-lg text-muted">Photographs to follow.</p> : null}
        </div>
      </section>
      {items.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {items.map((item) => (
              <li key={item.name} className="relative overflow-hidden rounded-md">
                <img src={item.image} alt={item.name} className="h-40 w-full object-cover sm:h-52" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-2 text-sm font-semibold leading-snug text-white sm:p-2.5">{item.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Shell>
  );
}

function CivilPage() {
  const group = construction.groups.find((item) => productSlug(item.title) === civilSlug);
  return (
    <WorksPage
      title="Civil works."
      lede="Roads, water, sanitation, earthworks and concrete, for public tenders and private clients. Drawings are prepared in-house and signed by a registered professional. Our civil technologist is an ECSA candidate and is completing a master's degree."
      trades={group?.products ?? []}
    />
  );
}

type GlazeSystem = { name: string; note?: string; image: string };
type GlazeGroup = { id: string; label: string; line: string; frames: string[]; items: GlazeSystem[] };

const glazingGroups: GlazeGroup[] = [
  {
    id: "windows",
    label: "Windows",
    line: "Casement, sliding, vertical sliding and shopfront.",
    frames: ["/photos/glaze-windows.jpg", "/photos/glaze-skyline.jpg", "/photos/glaze-slider.jpg"],
    items: [
      { name: "Swift 28.5 casement", note: "Starts here. 4 mm glass", image: "/photos/glaze-skyline.jpg" },
      { name: "Swift 30.5 window", note: "30.5 mm", image: "/photos/glaze-skyline.jpg" },
      { name: "Swift 34 window", note: "34 mm", image: "/photos/glaze-skyline.jpg" },
      { name: "Swift 38 window", note: "38 mm", image: "/photos/glaze-skyline.jpg" },
      { name: "Evolution bottom hung", note: "Opens in", image: "/photos/glaze-hung.jpg" },
      { name: "Skyline high performance window", note: "41 mm", image: "/photos/glaze-windows.jpg" },
      { name: "Serene tilt and turn window", image: "/photos/glaze-casement.jpg" },
      { name: "Elite sliding window", image: "/photos/glaze-slider.jpg" },
      { name: "500 Slenderline sliding window", image: "/photos/glaze-slider.jpg" },
      { name: "1000 Series sliding window", image: "/photos/glaze-slider.jpg" },
      { name: "Vert 70 vertical sliding window", image: "/photos/glaze-vert.jpg" },
      { name: "Clip 44 shopfront", image: "/photos/glaze-entrance.jpg" },
    ],
  },
  {
    id: "doors",
    label: "Doors",
    line: "Sliding, folding, hinged and pivot.",
    frames: ["/photos/glaze-slide-door.jpg", "/photos/glaze-palace.jpg", "/photos/glaze-fold.jpg"],
    items: [
      { name: "Icon sliding door", image: "/photos/glaze-slide-door.jpg" },
      { name: "Palace high performance sliding door", image: "/photos/glaze-palace.jpg" },
      { name: "Clip 44 internal sliding door", image: "/photos/glaze-roomslide.jpg" },
      { name: "Vistafold sliding folding door", image: "/photos/glaze-fold.jpg" },
      { name: "Serene hinged door", image: "/photos/glaze-hinged.jpg" },
      { name: "Clip 44 hinged door", image: "/photos/glaze-entrance.jpg" },
      { name: "Clip 44 pivot door", image: "/photos/glaze-pivot.jpg" },
    ],
  },
  {
    id: "bath",
    label: "Bath and Shower",
    line: "Shower doors, returns and bath screens.",
    frames: ["/photos/glaze-shower-slide.jpg", "/photos/glaze-shower-pivot.jpg", "/photos/glaze-bathscreen.jpg"],
    items: [
      { name: "Seal tri-slide shower door", image: "/photos/glaze-shower-slide.jpg" },
      { name: "Seal pivot shower door", image: "/photos/glaze-shower-pivot.jpg" },
      { name: "Seal fixed shower return panel", image: "/photos/glaze-shower-pivot.jpg" },
      { name: "Seal corner unit shower door", image: "/photos/glaze-shower-slide.jpg" },
      { name: "Splash triple sliding bath enclosure", image: "/photos/glaze-bathfold.jpg" },
      { name: "Splash fixed panel bath enclosure", image: "/photos/glaze-bathscreen.jpg" },
    ],
  },
  {
    id: "screens",
    label: "Barriers and Screens",
    line: "Balustrades, shutters, bars and insect screens.",
    frames: ["/photos/glaze-rail.jpg", "/photos/glaze-bars.jpg", "/photos/glaze-privacy.jpg"],
    items: [
      { name: "NewYork balustrade", image: "/photos/glaze-rail.jpg" },
      { name: "Horizon adjustable shutter", note: "For windows and doors", image: "/photos/glaze-louvre.jpg" },
      { name: "Guardian security barrier", note: "For windows and doors", image: "/photos/glaze-bars.jpg" },
      { name: "Tranquil sliding insect screen", note: "For doors", image: "/photos/glaze-flydoor.jpg" },
      { name: "Dusk insect screen", note: "For windows", image: "/photos/glaze-screen.jpg" },
      { name: "Cassette roll-up insect screen", note: "For windows", image: "/photos/glaze-screen.jpg" },
      { name: "Fixed louvre", note: "Y, oval, Z and lazy Z", image: "/photos/glaze-blades.jpg" },
      { name: "Clip louvre ventilator", note: "Clip-in, for a door", image: "/photos/glaze-blades.jpg" },
      { name: "Privé privacy screen", note: "Gate, fence and pergola", image: "/photos/glaze-privacy.jpg" },
      { name: "Meshtec", image: "/photos/glaze-flydoor.jpg" },
    ],
  },
  {
    id: "curtain",
    label: "Curtain Wall",
    line: "Pressure plate and flush glaze.",
    frames: ["/photos/glaze-curtain.jpg", "/photos/glaze-flush.jpg", "/photos/glaze-shop.jpg"],
    items: [
      { name: "Façade 60 pressure plate curtain wall", image: "/photos/glaze-curtain.jpg" },
      { name: "Façade 60 flush glaze curtain wall", image: "/photos/glaze-flush.jpg" },
    ],
  },
  {
    id: "industrial",
    label: "Industrial Extrusions",
    line: "Ladders, solar, transport, scaffolding and lighting.",
    frames: ["/photos/glaze-lights.jpg", "/photos/glaze-scaffold.jpg", "/photos/glaze-solar.jpg"],
    items: [
      { name: "Ladders", image: "/photos/glaze-ladder.jpg" },
      { name: "Trimmings", image: "/photos/glaze-trim.jpg" },
      { name: "Solar", note: "Roof mounts, ground mounts and carports", image: "/photos/glaze-solar.jpg" },
      { name: "Transport", note: "Sections for trucks, buses and trains", image: "/photos/glaze-transport.jpg" },
      { name: "Scaffolding", image: "/photos/glaze-scaffold.jpg" },
      { name: "Vehicle accessories", image: "/photos/glaze-canopy.jpg" },
      { name: "Aluminium lighting", image: "/photos/glaze-lights.jpg" },
      { name: "Stretch tent sections", image: "/photos/glaze-stretch.jpg" },
    ],
  },
];

function StillPhoto({ src }: { src: string }) {
  return (
    <div className="led-frame">
      <img src={src} alt="" className="stack-photo" loading="lazy" decoding="async" />
    </div>
  );
}

function GlazingPage() {
  const [open, setOpen] = useState<string | null>(null);
  const current = glazingGroups.find((item) => item.id === open) ?? null;
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [open]);

  return (
    <Shell>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <p className="text-xs font-semibold tracking-widest text-orange">CONSTRUCTION</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold md:text-5xl">Architectural glazing.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Wispeco-trained supply and installation. Crealco windows, doors, showers, screens and curtain wall, across the Home, Mansion, Mall and Tower ranges. Industrial extrusions sit with them.
          </p>
        </div>
      </section>
      {current ? (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="border border-line bg-card px-3 py-2 text-sm font-semibold"
          >
            All glazing
          </button>
          <h2 className="mt-6 text-3xl font-extrabold md:text-4xl">{current.label}</h2>
          <p className="mt-2 text-muted">{current.line}</p>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {current.items.map((item, index) => (
              <li key={item.name} className="flex flex-col border border-line bg-card">
                <StillPhoto src={item.image} />
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-semibold tracking-widest text-orange">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">{item.name}</h3>
                  {item.note ? <p className="mt-2 text-sm text-muted">{item.note}</p> : null}
                  <Link
                    to="/contact"
                    search={{ item: item.name }}
                    className="mt-4 inline-flex w-fit border border-line px-3 py-2 text-sm font-semibold"
                  >
                    Ask for a price
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {glazingGroups.map((group, index) => (
              <li key={group.id}>
                <button
                  type="button"
                  onClick={() => setOpen(group.id)}
                  className="flex h-full w-full flex-col border border-line bg-card text-left text-inherit"
                >
                  <TradePhoto images={group.frames} />
                  <span className="flex flex-1 flex-col p-4">
                    <span className="text-xs font-semibold tracking-widest text-orange">{String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-1 block text-xl font-bold leading-tight sm:text-2xl">{group.label}</span>
                    <span className="mt-2 block text-sm text-muted">{group.line}</span>
                    <span className="mt-4 inline-flex w-fit border border-line px-3 py-2 text-sm font-semibold">See the systems</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Shell>
  );
}

const hortWork = [
  { src: "/photos/hort-entrance.jpg", caption: "Entrance garden with paving and planted beds." },
  { src: "/photos/hort-path.jpg", caption: "Paved path with pebble joints and planting." },
  { src: "/photos/hort-curve.jpg", caption: "Curved bed with brick edging." },
  { src: "/photos/hort-pots.jpg", caption: "Gravel bed with bowl planters." },
  { src: "/photos/hort-court.jpg", caption: "Courtyard bed with a young tree." },
  { src: "/photos/hort-slate.jpg", caption: "Paving with a narrow bed against the wall." },
  { src: "/photos/hort-flags.jpg", caption: "Stone path through the garden." },
  { src: "/photos/hort-treebed.jpg", caption: "Planting retained around an existing tree." },
  { src: "/photos/hort-lawn.jpg", caption: "Lawn, edging and a circular bed." },
  { src: "/photos/hort-strip.jpg", caption: "Lawn and a new bed during installation." },
  { src: "/photos/hort-turf.jpg", caption: "Pavers with artificial grass joints." },
  { src: "/photos/hort-tap.jpg", caption: "Irrigation timer at an external tap." },
  { src: "/photos/hort-timer.jpg", caption: "Irrigation timer, filter and isolation valve." },
  { src: "/photos/hort-valves.jpg", caption: "Irrigation valve manifold." },
];

const hortIdeas = [
  { src: "/photos/idea-wall.jpg", name: "Planted feature wall" },
  { src: "/photos/idea-succulent.jpg", name: "Succulent planting in concrete planters" },
  { src: "/photos/idea-pebbles.jpg", name: "Pebble path with clipped topiary" },
  { src: "/photos/idea-circles.jpg", name: "Circular beds in a lawn" },
  { src: "/photos/idea-palm.jpg", name: "Palm in a stone ring" },
  { src: "/photos/idea-palm-b.jpg", name: "Palm with a stone feature" },
  { src: "/photos/idea-wave.jpg", name: "Illuminated planting beside a driveway" },
  { src: "/photos/idea-lights.jpg", name: "Illuminated planting along a path" },
  { src: "/photos/idea-stone.jpg", name: "Stone wall with a river-rock bed" },
  { src: "/photos/idea-drive.jpg", name: "Grass joints in a paved driveway" },
  { src: "/photos/idea-checks.jpg", name: "Lawn and paver courtyard" },
  { src: "/photos/idea-flowers.jpg", name: "Flowering joints between pavers" },
  { src: "/photos/idea-roses.jpg", name: "Rose garden" },
  { src: "/photos/idea-rockdrain.jpg", name: "Rock drainage along a wall" },
  { src: "/photos/idea-trench.jpg", name: "Drainage trench beside a lawn" },
  { src: "/photos/idea-water.jpg", name: "Water feature" },
];

function HorticulturePage() {
  const group = construction.groups.find((item) => productSlug(item.title) === horticultureSlug);
  return (
    <WorksPage
      title="Horticulture."
      lede="Grounds maintenance and horticultural work for commercial sites and private gardens, from scheduled grass cutting to garden care, palms and tree removal."
      trades={group?.products ?? []}
    >
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-3xl font-extrabold">Completed work.</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Selected gardens completed by Gibeza. Photographs of grass cutting, palm work and tree work will be added.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {hortWork.map((item) => (
              <li key={item.src} className="border border-line bg-card">
                <img src={item.src} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <p className="p-4 text-sm">{item.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-3xl font-extrabold">Creative ideas.</h2>
          <p className="mt-3 max-w-2xl text-muted">Design directions for a garden. These images are concepts, not photographs of completed Gibeza sites.</p>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {hortIdeas.map((item) => (
              <li key={item.src} className="flex flex-col border border-line bg-card">
                <img src={item.src} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-lg font-bold leading-tight">{item.name}</h3>
                  <Link
                    to="/contact"
                    search={{ item: item.name }}
                    className="mt-4 inline-flex w-fit border border-line px-3 py-2 text-sm font-semibold"
                  >
                    Ask for a price
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </WorksPage>
  );
}
