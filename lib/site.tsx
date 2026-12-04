import { brands, contact, group, projects, verticals, type Brand } from "./content";

// Public address of the site (Vercel env NEXT_PUBLIC_SITE_URL overrides it, e.g. for a new domain).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nrsgroups.in").replace(/\/$/, "");

export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

// Every public page, for the sitemap.
export function sitePaths(): string[] {
  return [
    "/",
    "/about",
    "/founder",
    "/businesses",
    ...verticals.map((v) => `/businesses/${v.slug}`),
    "/brands",
    ...brands.filter((b) => b.confirmed).map((b) => `/brands/${b.slug}`),
    "/projects",
    ...projects.filter((p) => !p.comingSoon).map((p) => `/projects/${p.slug}`),
    "/upcoming-plan",
    "/invest",
    "/careers",
    "/contact",
  ];
}

// schema.org data for search engines.
export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: group.name,
    url: SITE_URL,
    logo: abs("/images/brand/nrs-emblem.png"),
    image: abs("/images/og.jpg"),
    description: group.intro,
    foundingDate: group.established,
    founder: { "@type": "Person", name: "Ravinandan Prasad Verma" },
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shaila Tower, 6th Floor, Room 603, J-1/16, EP & GP Block, Sector V",
      addressLocality: "Salt Lake, Kolkata",
      postalCode: "700091",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    sameAs: contact.social.map((s) => s.href),
  };
}

export function brandLd(b: Brand) {
  const type = b.vertical === "Hospitality" ? "Hotel" : b.vertical === "Food & Dining" ? "Restaurant" : "NightClub";
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: b.name,
    url: abs(`/brands/${b.slug}`),
    image: abs(`/images/brands/${b.slug}/cover.jpg`),
    description: b.summary,
    ...(b.address ? { address: { "@type": "PostalAddress", streetAddress: b.address, addressCountry: "IN" } } : { address: { "@type": "PostalAddress", addressLocality: b.location, addressCountry: "IN" } }),
    ...(b.phone ? { telephone: b.phone } : {}),
    ...(b.url ? { sameAs: [b.url] } : {}),
    parentOrganization: { "@type": "Organization", name: group.name, url: SITE_URL },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
