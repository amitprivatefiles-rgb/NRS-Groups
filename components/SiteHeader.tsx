"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brandPlace, brands, contact, group, inDevelopment, verticals } from "@/lib/content";

type MenuItem = { href: string; label: string; note?: string };
type Menu = { href: string; label: string; items?: MenuItem[]; intro?: string };

const menus: Menu[] = [
  {
    href: "/about",
    label: "The Group",
    intro: "Since 2014, a group built on quality service.",
    items: [
      { href: "/about", label: "About NRS Group", note: "Story, vision & companies" },
      { href: "/founder", label: "Our Founder", note: "R. P. Verma" },
      { href: "/careers", label: "Careers", note: "Join the NRS family" },
    ],
  },
  {
    href: "/businesses",
    label: "Businesses",
    intro: `${verticals.length} verticals, one standard.`,
    items: verticals.map((v) => {
      // Name the vertical's brands (e.g. every hotel under Hospitality); fall back to the company.
      const names = v.brandSlugs
        .map((s) => brands.find((b) => b.slug === s && b.confirmed && !b.foodPagesOnly)?.name)
        .filter(Boolean);
      return { href: `/businesses/${v.slug}`, label: v.title, note: names.length ? names.join(" · ") : v.company.split(" · ")[0] };
    }),
  },
  {
    href: "/brands",
    label: "Our Brands",
    intro: "Hotels and restaurants guests come back to.",
    items: brands.filter((b) => b.confirmed && !b.foodPagesOnly).map((b) => ({ href: `/brands/${b.slug}`, label: b.name, note: brandPlace(b) })),
  },
  {
    href: "/projects",
    label: "Projects",
    intro: "What we are building next.",
    items: [
      ...inDevelopment().map((p) => ({ href: `/projects/${p.slug}`, label: p.name, note: p.status })),
      { href: "/upcoming-plan", label: "Upcoming Plan", note: "The road ahead" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

export function Logo({ footer }: { footer?: boolean }) {
  return (
    <span className={`brand${footer ? " brand--footer" : ""}`}>
      {/* Official NRS winged-shield emblem (from the group's logo artwork). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/brand/nrs-emblem.png" alt="" className="brand__emblem" width={600} height={292} />
      <span className="brand__text">
        <span className="brand__mark">NRS</span>
        <span className="brand__name">Group</span>
      </span>
    </span>
  );
}

// On a business's own pages, the header shows that business's logo (where one exists)
// instead of the NRS Group logo. Plate = logo artwork with its own white background.
// Hang = a larger transparent logo whose lower part drops below the header bar.
// w = width in px on desktop (phone uses about 65%).
const BUSINESS_LOGOS: { paths: string[]; src: string; alt: string; w?: number; plate?: boolean; hang?: boolean }[] = [
  { paths: ["/businesses/construction-and-real-estate", "/projects/nrs-pride"], src: "/images/brand/realtiven-logo-clear.png", alt: "Realtiven, Apna Ghar", hang: true, w: 250 },
  { paths: ["/businesses/manufacturing"], src: "/images/tesmy/logo.png", alt: "TESMY, Taste the happiness", hang: true, w: 175 },
  { paths: ["/brands/bistro-y"], src: "/images/brands/bistro-y/logo.png", alt: "Bistro Y", hang: true, w: 140 },
  { paths: ["/brands/hakkaland"], src: "/images/brands/hakkaland/logo.png", alt: "HakkaLand", hang: true, w: 260 },
  { paths: ["/brands/nrs-royal-palace"], src: "/images/brands/nrs-royal-palace/logo.png", alt: "NRS Royal Palace" },
];

function BusinessLogo({ src, alt, plate, hang, w }: { src: string; alt: string; plate?: boolean; hang?: boolean; w?: number }) {
  if (hang)
    return (
      <span className="brand brand--hang" style={{ "--logo-w": `${w ?? 200}px` } as React.CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="brand__hang" />
      </span>
    );
  return (
    <span className="brand brand--business">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={`brand__biz${plate ? " brand__biz--plate" : ""}`} />
      <span className="brand__by">
        An <strong>NRS Group</strong> company
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const bizLogo = BUSINESS_LOGOS.find((b) => b.paths.includes(pathname));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Mobile: which sub-menu is expanded (accordion).
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
    if (!open) setExpanded(null);
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isMobile = () => typeof window !== "undefined" && window.matchMedia("(max-width: 980px)").matches;

  const isActive = (m: Menu) =>
    pathname === m.href || pathname.startsWith(m.href + "/") || (m.items?.some((i) => pathname === i.href) ?? false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__left">
            <span className="topbar__sectors">Hospitality · Food & Dining · Business Centres · Construction · Entertainment · Manufacturing</span>
          </span>
          <span className="topbar__contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </span>
        </div>
      </div>
      <div className="container site-header__inner">
        <Link href="/" aria-label="NRS Group home">
          {bizLogo ? <BusinessLogo {...bizLogo} /> : <Logo />}
        </Link>
        <button
          type="button"
          className={`nav-toggle${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>
        <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main">
          {menus.map((m) => (
            <div key={m.href} className={`nav-item${m.items ? " has-menu" : ""}${expanded === m.href ? " is-expanded" : ""}`}>
              <Link
                href={m.href}
                className="nav-link"
                aria-current={isActive(m) ? "page" : undefined}
                aria-expanded={m.items ? expanded === m.href : undefined}
                onClick={(e) => {
                  // On phones a parent item opens its sub-menu instead of navigating.
                  if (m.items && isMobile()) {
                    e.preventDefault();
                    setExpanded((x) => (x === m.href ? null : m.href));
                  }
                }}
              >
                {m.label}
                {m.items && (
                  <svg viewBox="0 0 10 6" aria-hidden="true" className="caret">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                )}
              </Link>
              {m.items && (
                <div className="mega">
                  <div className="mega__intro">
                    <p className="mega__title">{m.label}</p>
                    <p>{m.intro}</p>
                  </div>
                  <ul className="mega__list">
                    <li className="mega__overview">
                      <Link href={m.href}>
                        <strong>{m.label}: overview</strong>
                      </Link>
                    </li>
                    {m.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href}>
                          <strong>{i.label}</strong>
                          {i.note && <span>{i.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <Link href="/invest#invest" className="btn btn--gold btn--sm nav-cta">
            Invest with us
          </Link>
        </nav>
      </div>
    </header>
  );
}
