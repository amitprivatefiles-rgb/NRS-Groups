import type React from "react";
import Link from "next/link";
import type { ArtKind, Brand, Project } from "@/lib/content";
import { brandPlace, companies, stats } from "@/lib/content";
import { Arrow, External } from "./Icons";
import { Counter } from "./Motion";
import Photo, { BrandLogo, hasBrandLogo } from "./Photo";

// Attribution for cover photos used under Creative Commons licences.
const PHOTO_CREDITS: Record<string, string> = {
  "/images/about/hero.jpg": "Howrah Bridge · Photo: Avikguru, Wikimedia Commons, CC BY 3.0",
  "/images/brands/nrs-royal-palace/hero.jpg": "Puri beach · Photo: Kritzolina, Wikimedia Commons, CC BY-SA 4.0",
  "/images/brands/nrs-royal-grand/hero.jpg": "Noida skyline · Photo: Divyendu Raj Sharma, Wikimedia Commons, CC BY-SA 4.0",
};

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  image,
  art = "skyline",
  tall,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  crumbs?: { href: string; label: string }[];
  image?: string;
  art?: ArtKind;
  tall?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={`page-hero${tall ? " page-hero--tall" : ""}`}>
      {image && <Photo src={image} alt="" art={art} className="page-hero__bg" priority />}
      <div className="container page-hero__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href}>
              <span aria-hidden="true"> / </span>
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
      {image && PHOTO_CREDITS[image] && <small className="page-hero__credit">{PHOTO_CREDITS[image]}</small>}
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  center,
  light,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <header className={`section-head${center ? " section-head--center" : ""}${light ? " section-head--light" : ""}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="lead">{intro}</p>}
    </header>
  );
}

export function FactRow({ facts, dark }: { facts: { value: string; label: string }[]; dark?: boolean }) {
  return (
    <dl className={`fact-row${dark ? " fact-row--dark" : ""}`}>
      {facts.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StatBand({ dark }: { dark?: boolean }) {
  return (
    <section className={`stats${dark ? " stats--dark" : ""}`} aria-label="NRS Group at a glance">
      <div className="container stats__grid">
        {stats().map((s) => (
          <div key={s.label} className="stat" data-reveal>
            <span className="stat__value">
              <Counter value={s.value} />
            </span>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// Company names joined with " · " in content, shown one per line.
export function CompanyLines({ company, className, as = "p" }: { company: string; className?: string; as?: "p" | "span" }) {
  const Tag = as;
  return (
    <Tag className={`co-lines${className ? ` ${className}` : ""}`}>
      {company.split(" · ").map((c) => (
        <span key={c}>{c}</span>
      ))}
    </Tag>
  );
}

export function Marquee() {
  const names = [...companies.map((c) => c.name), "NRS Royal Palace", "Bistro Y", "HakkaLand"];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...names, ...names].map((n, i) => (
          <span key={i}>
            {n}
            <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}

// Photo-free media panel (logo or name on navy) used wherever the brand's or
// project's own photo already appears on another page, so no photo repeats.
export function NameTile({ name, place, slug, className = "" }: { name: string; place?: string; slug?: string; className?: string }) {
  return (
    <div className={`name-tile ${className}`}>
      {slug && hasBrandLogo(slug) ? (
        <BrandLogo slug={slug} name={name} className="name-tile__logo" />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/nrs-emblem.png" alt="" className="name-tile__emblem" width={600} height={292} />
          <span className="name-tile__name">{name}</span>
        </>
      )}
      {place && <span className="name-tile__place">{place}</span>}
    </div>
  );
}

export function BrandCard({ brand, tile }: { brand: Brand; tile?: boolean }) {
  return (
    <article className="brand-card" data-reveal>
      <Link href={`/brands/${brand.slug}`} className="brand-card__media">
        {tile ? <NameTile name={brand.name} slug={brand.slug} /> : <Photo src={`/images/brands/${brand.slug}/cover.jpg`} alt={brand.name} art={brand.art} />}
        <span className="brand-card__vertical">{brand.vertical}</span>
      </Link>
      <div className="brand-card__body">
        <p className="brand-card__loc">{brandPlace(brand)}</p>
        <h3>
          <Link href={`/brands/${brand.slug}`}>{brand.name}</Link>
        </h3>
        <p>{brand.summary}</p>
        <Link href={`/brands/${brand.slug}`} className="text-link">
          Explore {brand.name} <Arrow />
        </Link>
      </div>
    </article>
  );
}

// Large alternating image/text panel used to present each brand.
export function BrandShowcase({ brand, flip, index, tile }: { brand: Brand; flip?: boolean; index?: number; tile?: boolean }) {
  return (
    <article className={`showcase${flip ? " showcase--flip" : ""}`}>
      <div className="showcase__media" data-reveal>
        {tile ? <NameTile name={brand.name} place={brandPlace(brand)} slug={brand.slug} /> : <Photo src={`/images/brands/${brand.slug}/cover.jpg`} alt={brand.name} art={brand.art} />}
        {index !== undefined && <span className="showcase__index">0{index + 1}</span>}
      </div>
      <div className="showcase__body" data-reveal>
        <p className="eyebrow">
          {brand.vertical} · {brandPlace(brand)}
        </p>
        <h3 className="showcase__title">{brand.name}</h3>
        <p className="lead">{brand.summary}</p>
        <ul className="ticks">
          {brand.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <FactRow facts={brand.facts.slice(0, 3)} />
        <div className="btn-row">
          <Link href={`/brands/${brand.slug}`} className="btn btn--navy">
            Discover {brand.name}
          </Link>
          {brand.url && (
            <a href={brand.url} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
              Visit website <External />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project, tile }: { project: Project; tile?: boolean }) {
  const body = (
    <>
      <div className="project-card__media">
        {tile ? <NameTile name={project.name} /> : <Photo src={`/images/projects/${project.slug}/cover.jpg`} alt={project.name} art={project.art} />}
        <span className={project.soldOut ? "badge badge--sold" : "badge"}>{project.status}</span>
      </div>
      <div className="project-card__body">
        <p className="brand-card__loc">{project.location}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        {!project.comingSoon && (
          <span className="text-link">
            View project <Arrow />
          </span>
        )}
      </div>
    </>
  );
  return project.comingSoon ? (
    <article className="project-card project-card--soon" data-reveal>
      {body}
    </article>
  ) : (
    <Link href={`/projects/${project.slug}`} className="project-card" data-reveal>
      {body}
    </Link>
  );
}

export function Gallery({ base, art, labels }: { base: string; art: ArtKind; labels: string[] }) {
  return (
    <div className="gallery">
      {labels.map((l, i) => (
        <figure key={l} className={`gallery__item gallery__item--${i}`} data-reveal>
          <Photo src={`${base}/${i + 1}.jpg`} alt={l} art={art} />
          <figcaption>{l}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function QuoteBand({ quote, by, role }: { quote: string; by: string; role: string }) {
  return (
    <section className="quote-band">
      <div className="container narrow" data-reveal>
        <span className="quote-band__mark" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote>{quote}</blockquote>
        <p className="quote-band__by">
          <strong>{by}</strong>
          <span>{role}</span>
        </p>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Grow with NRS Group",
  body = "Invest in our upcoming hotels, or bring us an idea worth building.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="cta-split">
      <Link href="/invest#invest" className="cta-split__panel cta-split__panel--dark" data-reveal>
        <p className="eyebrow">For investors</p>
        <h2>{title}</h2>
        <p>{body}</p>
        <span className="text-link text-link--light">
          Make an investment enquiry <Arrow />
        </span>
      </Link>
      <Link href="/invest#pitch" className="cta-split__panel cta-split__panel--gold" data-reveal>
        <p className="eyebrow">For founders & creators</p>
        <h2>Have an idea worth building?</h2>
        <p>Pitch a venture in hospitality, food, real estate or entertainment to the NRS leadership.</p>
        <span className="text-link">
          Pitch your idea <Arrow />
        </span>
      </Link>
    </section>
  );
}

// Portfolio grouped by business, in a fixed order: hotels, then restaurants, then nightlife.
// "cards" = compact cards (one photo, name, place, one line); "panels" = large image/text panels.
const PORTFOLIO_GROUPS = [
  { vertical: "Hospitality", title: "Hotels" },
  { vertical: "Food & Dining", title: "Restaurants & bars" },
  { vertical: "Entertainment", title: "Nightlife" },
] as const;

export function Portfolio({ brands, style }: { brands: Brand[]; style: "cards" | "panels" }) {
  let n = 0;
  return (
    <div className={`portfolio portfolio--${style}`}>
      {PORTFOLIO_GROUPS.map((g) => {
        const list = brands.filter((b) => b.vertical === g.vertical);
        if (!list.length) return null;
        return (
          <div key={g.vertical} className="portfolio__group">
            <div className="portfolio__head" data-reveal>
              <p className="eyebrow">{g.vertical}</p>
              <h3>
                {g.title} <span className="portfolio__count">{list.length}</span>
              </h3>
            </div>
            {style === "cards" ? (
              <div className="brand-grid portfolio__cards" style={{ "--cols": Math.min(list.length, 4) } as React.CSSProperties}>
                {list.map((b) => (
                  <BrandCard key={b.slug} brand={b} tile />
                ))}
              </div>
            ) : (
              <div className="showcases">
                {list.map((b) => {
                  const i = n++;
                  return <BrandShowcase key={b.slug} brand={b} flip={i % 2 === 1} index={i} tile />;
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
