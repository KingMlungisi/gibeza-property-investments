import { createFileRoute, Link } from "@tanstack/react-router";
import { departments } from "@/data/departments";
import { ckNumber, csdNumber, email } from "@/data/site";
import { PageHead, PointList, Shell } from "@/components/site/shell";

const work = [
  {
    title: "Electrical and C.O.C",
    text: "Domestic and industrial electrical work, maintenance, geysers, solar, CCTV, access control and lighting. Certificates of compliance where the installation needs one.",
  },
  {
    title: "Plumbing",
    text: "Plumbing on new builds and on maintenance contracts, including the hot-water side.",
  },
  {
    title: "Glass and aluminium",
    text: "Fabrication, maintenance and installation of glass, windows, doors, shopfronts, showers and balustrades. Fire-rated and fireproof glass, safety glass and bullet-resistant glass.",
  },
  {
    title: "Civil works",
    text: "Roads, stormwater, earthworks, concrete structures and the building work around them.",
  },
  {
    title: "Building and waterproofing",
    text: "General building, maintenance, renovations, roofs and torch-on waterproofing.",
  },
  {
    title: "CSD registered",
    text: `Registered on the National Treasury Central Supplier Database, supplier number ${csdNumber}, for government and private work.`,
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us | Gibeza Property Investments" },
      {
        name: "description",
        content: `CSD registered construction company in South Africa. Electrical and C.O.C, plumbing, glass and aluminium fabrication, maintenance and installation, civil works and fire-rated glass. CK ${ckNumber}. CSD ${csdNumber}.`,
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "GeneralContractor",
            name: "Gibeza Property Investments CC",
            email,
            identifier: [
              { "@type": "PropertyValue", name: "CK number", value: ckNumber },
              { "@type": "PropertyValue", name: "CSD number", value: csdNumber },
            ],
            areaServed: "South Africa",
            knowsAbout: work.map((item) => item.title),
          }),
        }}
      />
      <PageHead
        kicker="ABOUT US"
        title="More than a decade of building and supply."
        lede="Gibeza Property Investments CC works for private clients, the public sector and mining. Level 1 BBBEE. CSD registered."
      />
      <section className="border-b border-line">
        <dl className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold tracking-widest text-muted">CK NUMBER</dt>
            <dd className="mt-1 text-lg font-semibold">{ckNumber}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-widest text-muted">CSD NUMBER</dt>
            <dd className="mt-1 text-lg font-semibold">{csdNumber}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-widest text-muted">EMAIL</dt>
            <dd className="mt-1 text-lg font-semibold">
              <a href={`mailto:${email}`} className="hover:text-orange">
                {email}
              </a>
            </dd>
          </div>
        </dl>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">How we work</h2>
          <p className="mt-3 text-sm text-muted">
            We try to sit above the standard the work already has to meet, through training, partnerships and the way a
            job is run.
          </p>
          <p className="mt-3 text-sm text-muted">
            Service, honesty and a hard line on corruption. SHEQ sits inside the business, aligned with ISO 9001, ISO
            14001 and ISO 45001.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">Who we work for</h2>
          <PointList
            items={[
              "Private firms, hotels and estates",
              "Local to national government",
              "Mining",
              "Embassies and residential clients",
              "Developers, architects, contractors and consulting engineers",
            ]}
          />
        </div>
      </section>
      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold">The work</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted">
            Electrical and certificates of compliance, plumbing, glass and aluminium, civil works, fireproof glazing and
            the rest of the build. The shop sells the same materials.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {work.map((item) => (
              <li key={item.title} className="border border-line bg-paper p-5">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="products" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold">Products</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {departments.map((department) => (
              <Link
                key={department.id}
                to={department.to}
                className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium hover:border-ink"
              >
                {department.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="shop" className="border-t border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Shop</h2>
            <p className="mt-3 text-sm text-muted">
              Glass and aluminium are fabricated, maintained and installed from the Shop tab: windows, doors, shopfronts, showers, balustrades and fire-rated glass. Tools, printers and stationery are there too. Contract quantities are under Procurement. Plant goes out on the Rental tab.
            </p>
            <Link to="/shop" className="mt-6 inline-block text-sm font-semibold text-orange">
              Open the shop
            </Link>
          </div>
          <img src="/photos/glazing.jpg" alt="Aluminium shopfront glazing" className="h-64 w-full object-cover" />
        </div>
      </section>
      <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Gallery</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["/photos/hero.jpg", "Site work."],
            ["/photos/civil.jpg", "Civil works."],
            ["/photos/glazing.jpg", "Glazing."],
            ["/photos/lighting.jpg", "Lighting."],
            ["/photos/boardroom.jpg", "Interior refurbishment."],
            ["/photos/roads.jpg", "Road markings."],
          ].map(([src, caption]) => (
            <figure key={caption} className="border border-line bg-card">
              <img src={src} alt="" className="h-48 w-full object-cover" />
              <figcaption className="p-4 text-sm text-muted">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Shell>
  );
}
