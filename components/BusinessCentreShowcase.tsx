import { businessCentre as bc, presetHash } from "@/lib/businessCentre";
import { options } from "@/lib/content";
import BcEnquiry from "./BcEnquiry";
import Photo from "./Photo";

// NRS Business Centre: locations, workspace solutions, amenities, posters and the office enquiry form.
export default function BusinessCentreShowcase() {
  return (
    <>
      <section className="section section--alt">
        <div className="container">
          <div className="bc-head" data-reveal>
            <p className="eyebrow">{bc.company}</p>
            <h2>{bc.introTitle}</h2>
            <p className="lead">{bc.intro}</p>
            <div className="btn-row">
              {options.workspaceEnquiry.map((t, i) => (
                <a key={t} href={`#${presetHash(t)}`} className={i === 0 ? "btn btn--gold" : "btn btn--outline"}>
                  {t}
                </a>
              ))}
            </div>
          </div>

          <p className="eyebrow bc-sub">Our locations</p>
          <div className="bc-locations">
            {bc.locations.map((l) => (
              <article key={l.name} className="bc-loc" data-reveal>
                <Photo src={l.image} alt={`${l.name}, Sector V, Kolkata`} art="skyline" className="bc-loc__img" />
                <div className="bc-loc__body">
                  <h3>{l.name}</h3>
                  <p>{l.body}</p>
                  <p className="bc-loc__addr">{l.address}</p>
                  <a href={l.map} target="_blank" rel="noopener noreferrer" className="text-link">
                    View on map
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Workspace solutions</p>
          <h2 className="bc-title">Space that fits the way you work</h2>
          <div className="bc-solutions">
            {bc.solutions.map((s, i) => (
              <article key={s.title} className="value-card" data-reveal>
                <span className="value-card__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <ul className="bc-amenities">
            {bc.amenities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="bc-note">Amenities, seat availability and prices are confirmed at the time of enquiry.</p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">Inside NRS Business Centre</p>
          <h2 className="bc-title">Plug &amp; play offices in Sector V</h2>
          <div className="bc-posters">
            {bc.posters.map((p) => (
              <a key={p.src} href={p.src} target="_blank" rel="noopener noreferrer" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" width={1672} height={941} />
              </a>
            ))}
          </div>
          <p className="bc-note">Office images are illustrative.</p>
        </div>
      </section>

      <section className="section" id="bc-enquire">
        <div className="container split">
          <div data-reveal>
            <p className="eyebrow">Enquiry &amp; booking</p>
            <h2>Book a site visit, get a quotation or check availability</h2>
            <p className="lead">Share your team size, preferred location and move-in date. We will confirm availability and prices, and fix a time for you to visit.</p>
          </div>
          <div data-reveal>
            <BcEnquiry />
          </div>
        </div>
      </section>
    </>
  );
}
