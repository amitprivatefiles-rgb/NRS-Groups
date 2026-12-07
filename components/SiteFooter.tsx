import Link from "next/link";
import { brands, companies, contact, group, inDevelopment, listedBrands } from "@/lib/content";
import { Logo } from "./SiteHeader";

// Companies with a GSTIN, repeated so the slider always fills the width.
const withGst = companies.filter((c) => c.gstin);
const gstLoop = Array.from({ length: Math.max(withGst.length, 4) }, (_, i) => withGst[i % withGst.length]);

export default function SiteFooter() {
  const bistro = brands.find((b) => b.slug === "bistro-y");
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__about">
          <Logo footer />
          <p>{group.intro}</p>
          <p className="site-footer__motto">&ldquo;{group.philosophy}&rdquo;</p>
          <p className="site-footer__meaning">{group.philosophyMeaning} · Since {group.established}</p>
          <p className="socials">
            {contact.social.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </p>
        </div>
        <div>
          <h3>The Group</h3>
          <ul>
            <li><Link href="/about">About NRS Group</Link></li>
            <li><Link href="/founder">Our Founder</Link></li>
            <li><Link href="/businesses">Our Businesses</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/invest">Invest with Us</Link></li>
            <li><Link href="/upcoming-plan">Upcoming Plan</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3>Our Brands</h3>
          <ul>
            {listedBrands().map((b) => (
              <li key={b.slug}>
                <Link href={`/brands/${b.slug}`}>{b.name}</Link>
              </li>
            ))}
          </ul>
          <h3 className="site-footer__sub">Projects</h3>
          <ul>
            {inDevelopment().map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h3>Head Office</h3>
          <address>
            {contact.addressLines.map((l) => (
              <span key={l}>
                {l}
                <br />
              </span>
            ))}
          </address>
          <p>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          {bistro && (
            <>
              <h3 className="site-footer__sub">{bistro.name}</h3>
              <address>
                Ground Floor, Shaila Tower
                <br />
                {bistro.address}
              </address>
              <p>
                {bistro.hours && (
                  <>
                    {bistro.hours}
                    <br />
                  </>
                )}
                <Link href={`/brands/${bistro.slug}`}>Visit Bistro Y</Link>
              </p>
            </>
          )}
        </div>
      </div>
      <div className="container site-footer__base">
        <span>© {new Date().getFullYear()} NRS Group. All rights reserved.</span>
      </div>
      {/* GST numbers of the group's companies, sliding. */}
      <div className="gst-slider" aria-label="GST registrations">
        <div className="gst-slider__track">
          {[0, 1].map((k) =>
            gstLoop.map((c, r) => (
              <span key={`${k}-${r}`} aria-hidden={k === 1 ? true : undefined}>
                {c.name} <b>GSTIN {c.gstin}</b>
              </span>
            ))
          )}
        </div>
      </div>
    </footer>
  );
}
