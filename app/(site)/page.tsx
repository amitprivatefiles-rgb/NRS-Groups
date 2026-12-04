import Link from "next/link";
import { CtaBand, FactRow, Marquee, Portfolio, ProjectCard, QuoteBand, SectionHead, StatBand } from "@/components/Blocks";
import { Arrow, VerticalIcon } from "@/components/Icons";
import Photo, { BrandLogo } from "@/components/Photo";
import Slideshow from "@/components/Slideshow";
import { JsonLd, organizationLd } from "@/lib/site";
import { approach, destinations, founder, group, introSlides, listedBrands, numberWord, portfolioStyle, inDevelopment, projects, verticals } from "@/lib/content";

export default function Home() {
  const brands = listedBrands();
  const tarapith = projects.find((p) => p.featured)!;
  // Every real project (Tarapith, Pavilion, ...): the pipeline, not placeholder cards.
  const pipeline = inDevelopment();

  return (
    <>
      <JsonLd data={organizationLd()} />
      {/* ---------- Hero: plain background with a silver NRS pattern ---------- */}
      <section className="hero hero--plain">
        {/* Currency-style micro-lettering: a fine repeating "NRS" field. */}
        <div className="hero__micro" aria-hidden="true" />
        <div className="container hero__center">
          <p className="hero__tag">
            <span>NRS Group</span>
            <i aria-hidden="true">·</i>
            <span>Since {group.established}</span>
            <i aria-hidden="true">·</i>
            <span>Kolkata</span>
          </p>
          <h1>
            Building India&rsquo;s next landmarks, <em>across industries</em>
          </h1>
          <p className="lead">{group.intro}</p>
          <div className="btn-row hero__ctas">
            <a href="#invest" className="btn btn--silver">
              Invest with us
            </a>
            <a href="#pitch" className="btn btn--outline-light">
              I have an idea
            </a>
          </div>
          <div className="hero__highlight">
            <span className="pulse" aria-hidden="true" />
            <p>
              <strong>Now building:</strong> NRS Royal Heritage, a 60-room Rajasthani-style heritage hotel at Tarapith.{" "}
              <Link href="/projects/tarapith">See the project</Link>
            </p>
          </div>
          <div className="hero__brands">
            <span>Home of</span>
            {brands.map((b) => (
              <Link key={b.slug} href={`/brands/${b.slug}`} aria-label={b.name}>
                <BrandLogo slug={b.slug} name={b.name} balanced />
              </Link>
            ))}
            {/* Business logos that are not outlet brands: Realtiven (construction) and TESMY (manufacturing). */}
            {[
              { href: "/businesses/construction-and-real-estate", src: "/images/brand/realtiven-logo-clear.png", name: "Realtiven", h: 0.735 },
              { href: "/businesses/manufacturing", src: "/images/tesmy/logo.png", name: "TESMY", h: 0.847 },
            ].map((l) => (
              <Link key={l.href} href={l.href} aria-label={l.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={`${l.name} logo`} className="brand-logo brand-logo--balanced" style={{ "--logo-h": l.h } as React.CSSProperties} loading="lazy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Marquee />
      <StatBand />

      {/* ---------- Who we are ---------- */}
      <section className="section">
        <div className="container intro">
          <div className="intro__media" data-reveal>
            <Slideshow className="intro__slides" captions={introSlides.map((s) => s.caption)}>
              {introSlides.map((s, i) => (
                <Photo key={s.src} src={s.src} alt={s.caption} art={s.art} priority={i === 0} />
              ))}
            </Slideshow>
            <div className="intro__badge">
              <strong>2014</strong>
              <span>Year founded</span>
            </div>
          </div>
          <div data-reveal>
            <p className="eyebrow">Who we are</p>
            <h2>One group, many wings, one standard of service</h2>
            <p className="lead">{group.story[0]}</p>
            <p>{group.story[1]}</p>
            <p>{group.story[2]}</p>
            <div className="sign-row">
              <div>
                <strong>{founder.short}</strong>
                <span>{founder.title}</span>
              </div>
              <Link href="/about" className="btn btn--outline">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Verticals ---------- */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title={`${numberWord(verticals.length)} businesses, one group`}
            intro="Each NRS company supports the others: the construction arm builds what hospitality runs, and food & dining serves it."
            center
          />
          <div className="vertical-grid">
            {verticals.map((v) => (
              <Link key={v.key} href={`/businesses/${v.slug}`} className="vertical-card" data-reveal>
                <VerticalIcon kind={v.key} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
                <p className="vertical-card__co">{v.company}</p>
                <span className="text-link">
                  Learn more <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Integrated model ---------- */}
      <section className="section section--dark section--pattern">
        <div className="container">
          <SectionHead
            eyebrow="How it connects"
            title="We hold the land, build the hotel, and run it"
            intro="An integrated group means one team is accountable from the first brick to the guest's last night."
            light
          />
          <ol className="model">
            {approach.map((a, i) => (
              <li key={a.step} data-reveal>
                <span className="model__num">0{i + 1}</span>
                <span className="model__step">{a.step}</span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Portfolio: what NRS runs today, grouped by business ---------- */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head-row">
            <SectionHead
              eyebrow="Our portfolio"
              title="What NRS runs today"
              intro="Hotels by the sea and in the hills, restaurants and bars in Kolkata, and a night club on the way."
            />
            <Link href="/brands" className="btn btn--outline">
              All brands
            </Link>
          </div>
          <Portfolio brands={brands} style={portfolioStyle} />
        </div>
      </section>

      {/* ---------- Footprint ---------- */}
      <section className="section">
        <div className="container footprint">
          <div data-reveal>
            <p className="eyebrow">Where we are</p>
            <h2>Rooted in the east, growing with its destinations</h2>
            <p className="lead">
              From our head office in Kolkata, NRS Group operates and builds across West Bengal, Odisha, Sikkim and Uttar Pradesh, in the cities, temple towns, beaches and forests travellers love.
            </p>
            <Link href="/contact" className="text-link">
              Find us <Arrow />
            </Link>
          </div>
          <ul className="destinations">
            {destinations.map((d) => (
              <li key={d.name} data-reveal>
                <div>
                  <h3>{d.name}</h3>
                  <p className="muted">{d.region}</p>
                </div>
                <p>{d.role}</p>
                <span className={`status status--${d.status === "Operating" ? "live" : "soon"}`}>{d.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Flagship project ---------- */}
      <section className="flagship">
        <Photo src={`/images/projects/${tarapith.slug}/flagship.jpg`} alt="NRS Royal Heritage, Tarapith" art="tower" className="flagship__bg" />
        <div className="container flagship__inner">
          <div className="flagship__card" data-reveal>
            <p className="eyebrow">Flagship project · {tarapith.status}</p>
            <h2>{tarapith.name}</h2>
            <p className="feature__loc">{tarapith.location}</p>
            <p>{tarapith.summary}</p>
            <FactRow facts={tarapith.facts} dark />
            <div className="btn-row">
              <Link href="/invest#invest" className="btn btn--gold">
                Invest in Tarapith
              </Link>
              <Link href={`/projects/${tarapith.slug}`} className="btn btn--outline-light">
                Project details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Pipeline ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <SectionHead eyebrow="What’s next" title="More destinations on the way" />
            <Link href="/projects" className="btn btn--outline">
              All projects
            </Link>
          </div>
          <div className="project-grid">
            {pipeline.map((p) => (
              <ProjectCard key={p.slug} project={p} tile />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Vision / mission ---------- */}
      <section className="section section--alt">
        <div className="container pillars pillars--boxed">
          <article data-reveal>
            <p className="eyebrow">Our vision</p>
            <p className="pillar__text">{group.vision}</p>
          </article>
          <article data-reveal>
            <p className="eyebrow">Our mission</p>
            <p className="pillar__text">{group.mission}</p>
          </article>
          <article className="pillar--accent" data-reveal>
            <p className="eyebrow">Our philosophy</p>
            <p className="pillar__text pillar__text--lg">&ldquo;{group.philosophy}&rdquo;</p>
            <p className="pillar__meaning">{group.philosophyMeaning}</p>
          </article>
        </div>
      </section>

      {/* ---------- Founder ---------- */}
      <section className="section">
        <div className="container founder-teaser">
          <div data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/nrs-emblem.png" alt="NRS Group" className="founder-teaser__emblem" width={600} height={292} loading="lazy" />
          </div>
          <div data-reveal>
            <p className="eyebrow">Message from the founder</p>
            <blockquote className="quote">&ldquo;{founder.quote}&rdquo;</blockquote>
            <p className="muted">{founder.bio[0]}</p>
            <p className="signature">
              <strong>{founder.name}</strong>
              <span>{founder.title}</span>
            </p>
            <Link href="/founder" className="btn btn--navy">
              The founder&rsquo;s journey
            </Link>
          </div>
        </div>
      </section>

      <QuoteBand quote={group.philosophy} by={group.philosophyBy} role={group.philosophyMeaning} />

      <CtaBand />
    </>
  );
}
