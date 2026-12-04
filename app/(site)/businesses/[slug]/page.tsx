import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandCard, CtaBand, NameTile, PageHero, ProjectCard, SectionHead } from "@/components/Blocks";
import { Arrow, VerticalIcon } from "@/components/Icons";
import Photo, { hasPublicFile } from "@/components/Photo";
import PosterWall from "@/components/PosterWall";
import TesmyShowcase from "@/components/TesmyShowcase";
import BusinessCentreShowcase from "@/components/BusinessCentreShowcase";
import { businessCentre } from "@/lib/businessCentre";
import { companies, contact, inDevelopment, liveBrands, projects, verticals } from "@/lib/content";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return verticals.map((v) => ({ slug: v.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const v = verticals.find((x) => x.slug === slug);
  if (v?.key === "business") return { title: { absolute: businessCentre.seoTitle }, description: businessCentre.seoDescription, openGraph: { title: businessCentre.seoTitle, description: businessCentre.seoDescription, images: [{ url: v.image }] } };
  return v ? { title: v.title, description: v.body, openGraph: { title: `${v.title} | NRS Group`, description: v.body, images: [{ url: v.image }] } } : {};
}

export default async function VerticalPage({ params }: { params: Params }) {
  const { slug } = await params;
  const v = verticals.find((x) => x.slug === slug);
  if (!v) notFound();

  const brands = liveBrands().filter((b) => v.brandSlugs.includes(b.slug));
  // Hotels for Hospitality; every project (hotels and homes) for Construction.
  const relatedProjects =
    v.key === "construction" || v.key === "hospitality" ? inDevelopment() : [];
  // Sold-out homes stay on the Construction page under their own heading.
  const soldOut = v.key === "construction" ? projects.filter((p) => p.soldOut) : [];
  const groupCompanies = companies.filter((c) => v.company.includes(c.name.replace(/ \(OPC\)| Private Limited/g, "")));
  const facebook = contact.social.find((s) => s.label === "Facebook")!.href;
  const others = verticals.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={`Business vertical · ${v.company}`}
        title={v.title}
        intro={v.headline}
        crumbs={[
          { href: "/businesses", label: "Businesses" },
          { href: `/businesses/${v.slug}`, label: v.title },
        ]}
        image={v.image}
        art={v.art}
        tall
      >
        {v.key === "food" && (
          <div className="hero-logos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brands/bistro-y/logo.png" alt="Bistro Y" width={203} height={162} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brands/hakkaland/logo.png" alt="HakkaLand" className="hero-logos__wide" width={1368} height={312} />
          </div>
        )}
      </PageHero>

      <section className="section">
        <div className="container intro">
          <div data-reveal>
            <VerticalIcon kind={v.key} />
            <p className="eyebrow">Overview</p>
            <h2>{v.headline}</h2>
            {v.long.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : "muted"}>
                {p}
              </p>
            ))}
          </div>
          <figure className="photo-figure" data-reveal>
            {hasPublicFile(v.image.replace(".jpg", "-2.jpg")) ? <Photo src={v.image.replace(".jpg", "-2.jpg")} alt={v.photoCaption ? `${v.photoCaption.title}, ${v.photoCaption.text}` : v.title} art={v.art} className="tall-photo" /> : <NameTile name={v.title} place={v.company.split(" · ")[0]} className="tall-photo" />}
            {v.photoCaption && (
              <figcaption>
                <strong>{v.photoCaption.href ? <Link href={v.photoCaption.href}>{v.photoCaption.title}</Link> : v.photoCaption.title}</strong>
                <span>{v.photoCaption.text}</span>
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      {v.key === "business" && <BusinessCentreShowcase />}

      {v.key === "manufacturing" && (
        <section className="section section--alt" id="tesmy">
          <div className="container">
            <TesmyShowcase />
          </div>
        </section>
      )}

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Strengths" title={`What sets NRS ${v.title} apart`} center />
          <div className="values-grid">
            {v.points.map((p, i) => (
              <article key={p.title} className="value-card" data-reveal>
                <span className="value-card__num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {groupCompanies.length > 0 && (
        <section className="section section--dark">
          <div className="container">
            <SectionHead eyebrow="Companies" title={`The companies in ${v.title}`} light />
            <div className="co-cards">
              {groupCompanies.map((c) => (
                <article key={c.name} className="co-card" data-reveal>
                  <span>Since {c.year}</span>
                  <h3>{c.name}</h3>
                  <p>{c.sector}</p>
                </article>
              ))}
            </div>
            <p className="co-social">
              <a href={facebook} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                Visit our Facebook page
              </a>
            </p>
          </div>
        </section>
      )}

      {brands.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Brands" title={`Our ${v.title.toLowerCase()} brands`} />
            <div className="brand-grid">
              {brands.map((b) => (
                <BrandCard key={b.slug} brand={b} tile />
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <SectionHead eyebrow="Projects" title="In development" />
            <div className="project-grid">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} tile />
              ))}
            </div>
            {soldOut.length > 0 && (
              <>
                <div className="sold-head">
                  <SectionHead eyebrow="Delivered to buyers" title="Sold out" />
                </div>
                <div className="project-grid project-grid--sold">
                  {soldOut.map((p) => (
                    <ProjectCard key={p.slug} project={p} tile />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Explore further" title="Other NRS businesses" />
          <div className="vertical-grid vertical-grid--5">
            {others.map((o) => (
              <Link key={o.key} href={`/businesses/${o.slug}`} className="vertical-card" data-reveal>
                <VerticalIcon kind={o.key} />
                <h3>{o.title}</h3>
                <span className="text-link">
                  Learn more <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {v.key === "construction" && <PosterWall from={11} to={19} title="NRS Construction on Facebook" />}

      <CtaBand />
    </>
  );
}
