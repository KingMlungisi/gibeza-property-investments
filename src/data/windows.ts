import type { Product } from "./departments";

export type WindowSystem = {
  id: string;
  name: string;
  detail: string;
  image: string;
  minW: number;
  maxW: number;
  minH: number;
  maxH: number;
  panes: number;
  safetyOnly?: boolean;
};

export const windowSystems: WindowSystem[] = [
  {
    id: "side-hung",
    name: "Side-hung casement window",
    detail: "Side-hung casement on the 28.5 mm system. Glass from 4 mm. Frames 600–2400 mm wide and 900–1800 mm high.",
    image: "/photos/glaze-windows.jpg",
    minW: 600,
    maxW: 2400,
    minH: 900,
    maxH: 1800,
    panes: 2,
  },
  {
    id: "casement",
    name: "Casement window",
    detail: "Casement starts at 28.5 mm so it stays competitive. Glass from 4 mm. Frames 450–1200 mm wide and 450–1800 mm high.",
    image: "/photos/glaze-windows.jpg",
    minW: 450,
    maxW: 1200,
    minH: 450,
    maxH: 1800,
    panes: 1,
  },
  {
    id: "top-hung",
    name: "Top-hung window",
    detail: "Top-hung window. Glass from 4 mm. Frames 600–2400 mm wide and 600–1800 mm high.",
    image: "/photos/glaze-hung.jpg",
    minW: 600,
    maxW: 2400,
    minH: 600,
    maxH: 1800,
    panes: 1,
  },
  {
    id: "sliding",
    name: "Horizontal sliding window",
    detail: "Horizontal sliding window. Glass from 4 mm. Frames 900–2400 mm wide and 600–1500 mm high.",
    image: "/photos/glaze-windows.jpg",
    minW: 900,
    maxW: 2400,
    minH: 600,
    maxH: 1500,
    panes: 2,
  },
  {
    id: "top-light",
    name: "Top light",
    detail: "Ordered with a window. Standard top lights are 1500–3600 mm wide and 300 or 600 mm high.",
    image: "/photos/glaze-hung.jpg",
    minW: 1500,
    maxW: 3600,
    minH: 300,
    maxH: 600,
    panes: 1,
  },
  {
    id: "side-light",
    name: "Side light",
    detail: "Clip-on side light, ordered with a window. Standard widths 300, 600 and 900 mm, height 2100 mm. Safety glass only.",
    image: "/photos/glaze-windows.jpg",
    minW: 300,
    maxW: 900,
    minH: 2100,
    maxH: 2100,
    panes: 1,
    safetyOnly: true,
  },
];

export const extrusionFinishes = [
  {
    group: "Powder coat",
    colours: [
      { name: "White", swatch: "#f3f0e8" },
      { name: "Bronze", swatch: "#8c6239" },
      { name: "Black", swatch: "#1c1c1c" },
      { name: "Charcoal", swatch: "#3e4448" },
      { name: "Grey", swatch: "#8e9296" },
    ],
  },
  {
    group: "Anodised",
    colours: [
      { name: "Natural anodised", swatch: "#c8ccd0" },
      { name: "Bronze anodised", swatch: "#8a6a45" },
      { name: "Black anodised", swatch: "#2a2a2a" },
    ],
  },
  {
    group: "Mill",
    colours: [{ name: "Mill finish", swatch: "#d5d2cc" }],
  },
];

export const specialFinishes = [
  {
    group: "Woodlook and gold",
    colours: [
      { name: "Woodlook Cherry", swatch: "#7a3028" },
      { name: "Woodlook Mahogany", swatch: "#5c2418" },
      { name: "Woodlook Old Oak", swatch: "#8d6b43" },
      { name: "Woodlook Walnut", swatch: "#4a3422" },
      { name: "Gold", swatch: "#c6a15a" },
      { name: "Rose gold", swatch: "#c47862", face: "linear-gradient(145deg, #f8ece6 0%, #e7b39a 16%, #c47862 40%, #f3d7c8 58%, #a85a48 82%, #d48974 100%)" },
      { name: "New Silver", swatch: "#c9cccf", light: true },
      { name: "Silver Matt", swatch: "#b4b6b3" },
      { name: "Black Bronze", swatch: "#3a2b22" },
    ],
  },
  {
    group: "Anodising",
    colours: [
      { name: "Natural 10 micron", swatch: "#d5d8db", light: true },
      { name: "Natural 15 micron", swatch: "#c5c8cc", light: true },
      { name: "Natural 25 micron", swatch: "#b4b8bc" },
      { name: "Bronze 15 micron", swatch: "#8a6844" },
      { name: "Bronze 25 micron", swatch: "#6e5234" },
      { name: "Black 15 micron", swatch: "#2a2a2a" },
      { name: "Black 25 micron", swatch: "#141414" },
    ],
  },
  {
    group: "Gloss",
    colours: [
      { name: "Bright Green", swatch: "#3f8f3a" },
      { name: "Fence Green", swatch: "#2f6b32" },
      { name: "Dark Burgundy", swatch: "#6e2433" },
      { name: "Light Avocado", swatch: "#7d8a45" },
      { name: "Call Green", swatch: "#4e7a3a" },
      { name: "Earth Cream", swatch: "#e6d7b8", light: true },
      { name: "Earth Yellow", swatch: "#d2a83a" },
      { name: "Springbok Green", swatch: "#3e6b4a" },
      { name: "Teal Blue", swatch: "#2f6f78" },
      { name: "Light Beige", swatch: "#e4d3b4", light: true },
      { name: "Marine Blue", swatch: "#1f4e79" },
      { name: "Celtic Green", swatch: "#1f6b4a" },
      { name: "Saltire Blue", swatch: "#2a4f86" },
      { name: "Claret", swatch: "#7a2344" },
      { name: "Lemon Yellow", swatch: "#e6c84a" },
      { name: "Zinc Yellow", swatch: "#d6b12a" },
      { name: "Vermilion", swatch: "#d04a2a" },
      { name: "Bright Red Orange", swatch: "#e25822" },
      { name: "Light Orange", swatch: "#f0a05a" },
      { name: "Traffic Red", swatch: "#c4232a" },
      { name: "Light Straw", swatch: "#ead7a2", light: true },
      { name: "Azure Blue", swatch: "#3a7ec2" },
      { name: "Turquoise Blue", swatch: "#2f9aa8" },
      { name: "Water Blue", swatch: "#7eb6d4" },
      { name: "Strong Blue", swatch: "#1d4e89" },
      { name: "Anthracite Grey", swatch: "#3a3e42" },
      { name: "Stone Grey", swatch: "#8a8680" },
      { name: "Sepia Brown", swatch: "#6b4a32" },
      { name: "Jet Black", swatch: "#111111" },
      { name: "Pure White", swatch: "#f7f7f5", light: true },
      { name: "Traffic White", swatch: "#f4f6f8", light: true },
    ],
  },
  {
    group: "Matt",
    colours: [
      { name: "Light Moss Green", swatch: "#7f8f62" },
      { name: "Light Bronze", swatch: "#a67c52" },
      { name: "Hipca White", swatch: "#f3efe6", light: true },
      { name: "Umber", swatch: "#6a4a32" },
      { name: "Dark Umber Grey", swatch: "#4e463f" },
      { name: "Roller White", swatch: "#f2f1ec", light: true },
      { name: "Flag Green", swatch: "#2f6a3a" },
      { name: "Moss Green", swatch: "#5d6b45" },
      { name: "Silky Grey", swatch: "#b7b3ae", light: true },
      { name: "Signal White", swatch: "#f6f6f4", light: true },
      { name: "Satin Jet Black", swatch: "#1a1a1a" },
      { name: "Grey Aluminium", swatch: "#8e9296" },
      { name: "Graphite Grey", swatch: "#4a4e52" },
      { name: "Silk Grey", swatch: "#9aa0a4" },
      { name: "Seal Grey", swatch: "#6d7378" },
      { name: "Black Grey", swatch: "#2e3236" },
      { name: "Pale Grey", swatch: "#d5d6d8", light: true },
      { name: "Ash Grey", swatch: "#b7b4ae" },
      { name: "Traffic Grey", swatch: "#8d9296" },
      { name: "Aluminium Grey", swatch: "#a8adb2", light: true },
    ],
  },
];

export function findFinish(name: string) {
  const all = [...extrusionFinishes, ...specialFinishes].flatMap((group) => group.colours);
  return all.find((item) => item.name === name);
}

type GlassKind = "annealed" | "patterned" | "laminated" | "toughened" | "fire" | "igu-annealed" | "igu-laminated";

const maxArea: Record<GlassKind, Record<number, number>> = {
  annealed: { 3: 0.75, 4: 1.5, 5: 2.1, 6: 3.2, 8: 4.6, 10: 6, 12: 6 },
  patterned: { 3: 0.75, 4: 1.2, 5: 1.9, 6: 2.6, 8: 3.4 },
  laminated: { 6: 2.9, 8: 4.3, 10: 5.7, 12: 5.7 },
  toughened: { 4: 1.9, 5: 3, 6: 4.5, 8: 8, 10: 8, 12: 8 },
  fire: { 6: 2.6, 8: 3.4 },
  "igu-annealed": { 4: 2, 5: 2.8, 6: 4.27, 8: 6.13, 10: 8, 12: 8 },
  "igu-laminated": { 6: 3.87, 8: 5.73, 10: 7.6, 12: 7.6 },
};

function band(mm: number) {
  if (mm >= 12) return 12;
  if (mm >= 10) return 10;
  if (mm >= 8) return 8;
  if (mm >= 6) return 6;
  if (mm >= 5) return 5;
  if (mm >= 4) return 4;
  return 3;
}

export function classifyGlass(name: string) {
  const n = name.toLowerCase();
  const thickness = Number((n.match(/(\d+(?:\.\d+)?)\s*mm/) || [])[1] || 0);
  const safety = /laminat|pvb|toughened|fire|wired/.test(n);
  if (/fire|wired|pyro/.test(n)) return { kind: "fire" as GlassKind, thickness: thickness >= 8 ? 8 : 6, safety: true };
  if (/insulated/.test(n)) {
    const lights = [...n.matchAll(/(\d+(?:\.\d+)?)/g)].map((hit) => Number(hit[1])).filter((value) => value < 20);
    const weakest = lights.length ? Math.min(...lights) : 6;
    const laminated = weakest >= 6.3 || /6\.38|8\.38/.test(n);
    return {
      kind: (laminated ? "igu-laminated" : "igu-annealed") as GlassKind,
      thickness: band(weakest),
      safety: laminated,
    };
  }
  if (/toughened/.test(n)) return { kind: "toughened" as GlassKind, thickness: band(thickness), safety: true };
  if (/laminat|pvb/.test(n)) return { kind: "laminated" as GlassKind, thickness: band(thickness), safety: true };
  if (/stippolite|obscure|pacific/.test(n)) return { kind: "patterned" as GlassKind, thickness: band(thickness), safety: false };
  return { kind: "annealed" as GlassKind, thickness: band(thickness), safety };
}

export function glassLimit(name: string, paneArea: number, safetyOnly: boolean) {
  const glass = classifyGlass(name);
  const max = maxArea[glass.kind][glass.thickness] ?? null;
  if (safetyOnly && !glass.safety) {
    return { ok: false, max, note: "Side lights must be safety glass under SANS 10400-N." };
  }
  if (max == null) {
    return { ok: false, max, note: "SAGGA does not allow this thickness for that glass type." };
  }
  if (paneArea > max + 0.001) {
    const three = glass.thickness === 3 ? "3 mm stops at 0.75 m². " : "";
    return { ok: false, max, note: `${three}SAGGA limit ${max} m². This pane is ${paneArea.toFixed(2)} m².` };
  }
  return { ok: true, max, note: `SAGGA limit ${max} m². This pane is ${paneArea.toFixed(2)} m².` };
}

type CatalogueWindow = {
  code: string;
  type: "Top hung" | "Side slide" | "Side hung";
  width: number;
  height: number;
  shape: string;
  system: string;
  image: string;
};

const topHungRows: { height: number; suffix: string; prefixes: string[] }[] = [
  { height: 600, suffix: "6", prefixes: ["PT", "PT", "PT", "PT", "PT", "PTTT", "PT", "PTT", "PT", "PTT"] },
  { height: 900, suffix: "9", prefixes: ["PT", "PT", "PT", "PT", "PT", "PTT", "PT", "PTT", "PT", "PTT"] },
  { height: 1200, suffix: "12", prefixes: ["PT", "PT", "PT", "PT", "PTT", "PTTT", "PTT", "PTTT", "PT", "PTTT"] },
  { height: 1500, suffix: "15", prefixes: ["PTT", "PT", "PT", "PT", "PTT", "PTTT", "PTT", "PTTT", "PT", "PTTT"] },
  { height: 1800, suffix: "18", prefixes: ["PTT", "PT", "PT", "PT", "PTT", "PTTT", "PTT", "PTTT", "PT", "PTTT"] },
];

const topHungWidths = [600, 900, 1200, 1500, 1800, 1800, 2100, 2100, 2400, 2400];

function widthCode(width: number) {
  return String(width / 100);
}

function topShape(prefix: string, width: number) {
  const leaves = prefix.length - 1;
  if (leaves >= 3) return "3 glass lights, all top hung";
  if (leaves === 2) return "2 glass lights, both top hung";
  if (width >= 1200) return "2 glass lights, one top hung and one fixed";
  return "1 glass light, top hung";
}

function sideShape(prefix: string, width: number) {
  if (prefix === "PSS") return "3 glass lights, two side hung and one fixed";
  if (width <= 600) return "1 glass light, side hung";
  return "2 glass lights, one side hung and one fixed";
}

const topHung: CatalogueWindow[] = topHungRows.flatMap((row) =>
  topHungWidths.map((width, index) => {
    const prefix = row.prefixes[index];
    return {
      code: `${prefix}${widthCode(width)}${row.suffix}`,
      type: "Top hung" as const,
      width,
      height: row.height,
      shape: topShape(prefix, width),
      system: "top-hung",
      image: "/photos/glaze-hung.jpg",
    };
  }),
);

const casementWidths = [450, 600, 900, 1200];
const casementHeights = [450, 600, 900, 1200, 1500, 1800];

function sizeToken(mm: number) {
  return mm === 450 ? "45" : String(mm / 100);
}

const listed = new Set(topHung.map((item) => item.code));

const casementPlain: CatalogueWindow[] = [];
const casementM: CatalogueWindow[] = [];

for (const height of casementHeights) {
  for (const width of casementWidths) {
    const code = `PT${sizeToken(width)}${sizeToken(height)}`;
    if (!listed.has(code)) {
      casementPlain.push({
        code,
        type: "Top hung",
        width,
        height,
        shape: topShape("PT", width),
        system: "top-hung",
        image: "/photos/glaze-hung.jpg",
      });
    }
    casementM.push({
      code: `${code}M`,
      type: "Top hung",
      width,
      height,
      shape: "2 glass lights, top hung over a fixed light",
      system: "top-hung",
      image: "/photos/glaze-hung.jpg",
    });
  }
}

const slideHeights = [600, 900, 1200, 1500];
const slideWidths = [900, 1200, 1500, 1800, 2100, 2400];

const sideSlides: CatalogueWindow[] = slideHeights.flatMap((height) => {
  const suffix = height === 600 ? "6" : height === 900 ? "9" : height === 1200 ? "12" : "15";
  const two = slideWidths.map((width) => ({
    code: `HS${widthCode(width)}${suffix}`,
    type: "Side slide" as const,
    width,
    height,
    shape: "2 glass lights, both slide",
    system: "sliding",
    image: "/photos/glaze-slider.jpg",
  }));
  const four = [2100, 2400].map((width) => ({
    code: `HS${widthCode(width)}${suffix} · 4 lights`,
    type: "Side slide" as const,
    width,
    height,
    shape: "4 glass lights, all slide",
    system: "sliding",
    image: "/photos/glaze-slider.jpg",
  }));
  return [...two, ...four];
});

const sideHungHeights = [900, 1200, 1500, 1800];
const sideHungWidths = [600, 1200, 1500, 1800, 1800, 2100, 2400];
const sideHungPrefixes = ["PS", "PS", "PS", "PS", "PSS", "PS", "PS"];

const sideHung: CatalogueWindow[] = sideHungHeights.flatMap((height) => {
  const suffix = height === 900 ? "9" : height === 1200 ? "12" : height === 1500 ? "15" : "18";
  return sideHungWidths.map((width, index) => {
    const prefix = sideHungPrefixes[index];
    return {
      code: `${prefix}${widthCode(width)}${suffix}`,
      type: "Side hung" as const,
      width,
      height,
      shape: sideShape(prefix, width),
      system: "side-hung",
      image: "/photos/glaze-windows.jpg",
    };
  });
});

export const jaridaWindows: CatalogueWindow[] = [...casementPlain, ...casementM, ...topHung, ...sideSlides, ...sideHung];

function windowArt(code: string) {
  const slug = code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/windows/${slug}.svg`;
}

export function windowProducts(): Product[] {
  return jaridaWindows.map((item) => ({
    name: `${item.code} · ${item.type}`,
    detail: `${item.width} × ${item.height} mm. ${item.shape}.`,
    image: windowArt(item.code),
    material: 0,
    markup: 0,
    window: item.system,
  }));
}
