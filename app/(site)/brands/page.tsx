import type { Metadata } from "next";
import Link from "next/link";
import { BrandShowcase, CompanyLines, CtaBand, PageHero, QuoteBand, SectionHead, StatBand } from "@/components/Blocks";
import { Arrow } from "@/components/Icons";
import { brandPlace, group, inDevelopment, listedBrands, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Brands",
  description: "NRS Royal Palace, NRS Hillton, Norling Retreat, Kingston, Royal Grand, Bistro Y, HakkaLand and Sin City: the hotels, restaurants and night club of NRS Group.",
};

export default function BrandsPage() {
  const brands = listedBrands();
  const hospitality = brands.filter((b) => b.vertical === "Hospitality");
  const food = brands.filter((b) => b.vertical === "Food & Dining");
  const entertainment = brands.filter((b) => b.vertical === "Entertainment");

  const item = (b: (typeof brands)[number]) => ({ href: `/brands/${b.slug}`, kind: b.vertical, name: b.name, place: brandPlace(b) });
  const groups = [
    {
      key: "nrs",
      logos: [{ src: "/images/brand/nrs-emblem.png", alt: "NRS", h: 56 }],
      company: "NRS Hospitality Private Limited · Verma Holiday Hotel & Resorts (OPC) Private Limited · NRS Dream Entertainment Private Limited",
      items: [...hospitality, ...brands.filter((b) => b.slug === "shradha"), ...entertainment].map(item),
    },
    {
      key: "food",
      logos: [
        { src: "/images/brands/bistro-y/logo.png", alt: "Bistro Y", h: 64 },
        { src: "/images/brands/hakkaland/logo.png", alt: "HakkaLand", h: 36 },
      ],
      company: "Bistro-Y Foods Private Limited · Buono Gusto Foods Private Limited",
      items: food.filter((b) => b.slug !== "shradha").map(item),
    },
    {
      key: "realtiven",
      logos: [{ src: "/images/brand/realtiven-logo-clear.png", alt: "Realtiven, Apna Ghar", h: 64 }],
      company: "Realtiven Construction Private Limited",
      items: [
        { href: "/businesses/construction-and-real-estate", kind: "Construction & Real Estate", name: "NRS Construction", place: "Kolkata" },
        ...projects.filter((p) => !p.comingSoon).map((p) => ({ href: `/projects/${p.slug}`, kind: "Project", name: p.name, place: p.status })),
      ],
    },
    {
      key: "tesmy",
      logos: [{ src: "/images/tesmy/logo.png", alt: "TESMY, Taste the happiness", h: 70 }],
      company: "NRS Manufacturing and Packaging Private Limited",
      items: [{ href: "/businesses/manufacturing", kind: "Manufacturing", name: "TESMY snacks", place: "22 snacks · Coming soon" }],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Our brands"
        title="Hotels, Restaurants & Nightlife"
        intro="Every NRS brand is run to one standard: quality first, from the front desk to the kitchen."
        crumbs={[{ href: "/brands", label: "Our Brands" }]}
        image="/images/brands/hero.jpg"
        stack
        art="palace"
      />

      {/* Brand index, grouped by company, below the cover image (not on top of it). */}
      <section className="section section--dark brand-index">
        <div className="container">
          <div className="brand-groups">
            {groups.map((g) => (
              <div key={g.key} className="brand-group">
                <div className={`brand-group__logos${g.logos.length > 1 ? " brand-group__logos--stack" : ""}`}>
                  {g.logos.map((l) => (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img key={l.src} src={l.src} alt={l.alt} style={{ height: l.h }} loading="lazy" />
                  ))}
                </div>
                <CompanyLines company={g.company} className="brand-group__co" />
                <ul>
                  {g.items.map((i) => (
                    <li key={i.href + i.name}>
                      <Link href={i.href}>
                        <span>{i.kind}</span>
                        <strong>{i.name}</strong>
                        <em>{i.place}</em>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Hospitality"
            title="Hotels by the sea and in the hills"
            intro="Puri, New Digha, Darjeeling, Gangtok and Noida: destinations people already love, with rooms, restaurants and event spaces under one roof."
          />
          <div className="showcases">
            {hospitality.map((b, i) => (
              <BrandShowcase key={b.slug} brand={b} index={i} />
            ))}
          </div>
        </div>
      </section>

      <QuoteBand quote={group.philosophy} by={group.philosophyBy} role={group.philosophyMeaning} />

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Food & Dining"
            title="Restaurants and bars Kolkata keeps coming back to"
            intro="Food is where NRS began. Bistro-Y Foods Private Limited was founded in 2013, a year before the group's first company."
          />
          <div className="showcases">
            {food.map((b, i) => (
              <BrandShowcase key={b.slug} brand={b} flip={i % 2 === 0} index={hospitality.length + i} />
            ))}
          </div>
        </div>
      </section>

      {entertainment.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead
              eyebrow="Entertainment"
              title="Let the Sin begin"
              intro="NRS Dream Entertainment brings a new night club to Sector V, Kolkata."
            />
            <div className="showcases">
              {entertainment.map((b, i) => (
                <BrandShowcase key={b.slug} brand={b} index={hospitality.length + food.length + i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <StatBand dark />

      <section className="section">
        <div className="container coming" data-reveal>
          <div>
            <p className="eyebrow">Coming to the portfolio</p>
            <h2>New destinations are on the way</h2>
            <p className="lead">
              NRS Royal Heritage, the mahal hotel at Tarapith, is under construction.
            </p>
          </div>
          <ul className="coming__list">
            {inDevelopment().map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`}>
                    <strong>{p.name}</strong>
                    <span>
                      {p.location} · {p.status}
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
