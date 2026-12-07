import type { Metadata } from "next";
import Link from "next/link";
import { CompanyLines, CtaBand, PageHero, QuoteBand, SectionHead } from "@/components/Blocks";
import { VerticalIcon } from "@/components/Icons";
import Photo from "@/components/Photo";
import { companies, founder, group, verticals } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Founder",
  description: "Mr. Ravinandan Prasad Verma (R. P. Verma), Founder, Chairman & Managing Director of NRS Group.",
};

export default function FounderPage() {
  return (
    <>
      <PageHero
        eyebrow="Our founder"
        title={founder.name}
        intro={founder.title}
        crumbs={[{ href: "/founder", label: "Founder" }]}
        image="/images/founder-cover.jpg"
        fit
        art="compass"
      />

      {/* Profile: full photo with his words and key facts */}
      <section className="section">
        <div className="container founder-intro">
          <div data-reveal>
            <Photo src="/images/founder.jpg" alt={`${founder.name} beside his life mantra, "Zindagi Mein Khush Raho"`} art="compass" className="founder-photo" priority />
          </div>
          <div data-reveal>
            <p className="eyebrow">In his words</p>
            <blockquote className="quote quote--lg">&ldquo;{founder.quote}&rdquo;</blockquote>
            <p className="founder__caption founder__caption--left">
              <strong>{founder.short}</strong>
              <span>{founder.title}</span>
            </p>
            <dl className="founder__facts">
              <div>
                <dt>Companies founded</dt>
                <dd>{companies.length}</dd>
              </div>
              <div>
                <dt>Business verticals</dt>
                <dd>{verticals.length}</dd>
              </div>
              <div>
                <dt>First venture</dt>
                <dd>2013</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Story and principles */}
      <section className="section section--alt">
        <div className="container founder-story">
          <div data-reveal>
            <h2 className="h3">From an ordinary employee to the head of a diversified group</h2>
            {founder.bio.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : "muted"}>
                {p}
              </p>
            ))}
          </div>
          <div data-reveal>
            <h2 className="h3">Guiding principles</h2>
            <ul className="principles">
              {founder.principles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <QuoteBand quote={group.philosophy} by={group.philosophyBy} role={group.philosophyMeaning} />

      {/* Journey */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="The journey" title="From a single venture to a diversified group" center />
          <ol className="vtimeline">
            {founder.timeline.map((t) => (
              <li key={t.year} data-reveal>
                <span className="vtimeline__year">{t.year}</span>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What he built */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="His legacy so far"
            title="The businesses he built"
            intro="Each vertical began as a single company and grew into a business line of its own."
          />
          <div className="vertical-grid">
            {verticals.map((v) => (
              <Link key={v.key} href={`/businesses/${v.slug}`} className="vertical-card" data-reveal>
                <VerticalIcon kind={v.key} />
                <h3>{v.title}</h3>
                <CompanyLines company={v.company} className="vertical-card__co" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Build the next chapter with us" />
    </>
  );
}
