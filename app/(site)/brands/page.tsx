import type { Metadata } from "next";
import Link from "next/link";
import { BrandShowcase, CtaBand, PageHero, QuoteBand, SectionHead, StatBand } from "@/components/Blocks";
import { Arrow } from "@/components/Icons";
import { BrandLogo } from "@/components/Photo";
import { group, inDevelopment, listedBrands } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Brands",
  description: "NRS Royal Palace, NRS Hillton, Norling Retreat, Kingston, Royal Grand, Bistro Y, HakkaLand and Sin City: the hotels, restaurants and night club of NRS Group.",
};

export default function BrandsPage() {
  const brands = listedBrands();
  const hospitality = brands.filter((b) => b.vertical === "Hospitality");
  const food = brands.filter((b) => b.vertical === "Food & Dining");
  const entertainment = brands.filter((b) => b.vertical === "Entertainment");

  return (
    <>
      <PageHero
        eyebrow="Our brands"
        title="Hotels, restaurants and nightlife"
        intro="Every NRS brand is run to one standard: quality first, from the front desk to the kitchen."
        crumbs={[{ href: "/brands", label: "Our Brands" }]}
        image="/images/brands/hero.jpg"
        art="palace"
      />

      {/* Brand index with logos, below the cover image (not on top of it). */}
      <section className="section section--dark brand-index">
        <div className="container">
          <ul className="hero-index">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/brands/${b.slug}`}>
                  <BrandLogo slug={b.slug} name={b.name} />
                  <span>{b.vertical}</span>
                  <strong>{b.name}</strong>
                  <em>{b.location}</em>
                </Link>
              </li>
            ))}
          </ul>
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
