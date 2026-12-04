"use client";

import { useState } from "react";
import { tesmy } from "@/lib/tesmy";
import ContactForm from "./ContactForms";

// TESMY on the Manufacturing page: intro, about, 22-snack range by collection,
// and the distribution-partner enquiry. Every product is "Coming soon".
export default function TesmyShowcase() {
  const [col, setCol] = useState<string>("All");
  const list = col === "All" ? tesmy.products : tesmy.products.filter((p) => p.collection === col);
  return (
    <div className="tesmy">
      <div className="tesmy__head" data-reveal>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/tesmy/logo.png" alt="TESMY: Taste the happiness" className="tesmy__logo" width={600} height={430} />
        <div>
          <p className="eyebrow">TESMY · {tesmy.company}</p>
          <h2>{tesmy.hero}</h2>
          <p className="lead">{tesmy.intro}</p>
          <p className="tesmy__soon">
            <span>Coming soon</span> {tesmy.availability}
          </p>
          <div className="btn-row">
            <a href="#tesmy-range" className="btn btn--navy">
              Explore our snacks
            </a>
            <a href="#tesmy-partner" className="btn btn--outline">
              Partner with us
            </a>
          </div>
        </div>
      </div>

      <div className="tesmy__about" data-reveal>
        <p className="eyebrow">About TESMY</p>
        <p>{tesmy.about}</p>
        <p className="tesmy__mantra">Zindagi Mein Khush Raho.</p>
      </div>

      <div id="tesmy-range" className="tesmy__range">
        <p className="eyebrow">Our snacks collection</p>
        <h3 className="tesmy__range-title">{tesmy.collectionIntro}</h3>
        <div className="tesmy__tabs" role="tablist" aria-label="TESMY collections">
          {["All", ...tesmy.collections.map((c) => c.title)].map((c) => {
            const n = c === "All" ? tesmy.products.length : tesmy.products.filter((p) => p.collection === c).length;
            return (
              <button key={c} type="button" role="tab" aria-selected={col === c} className={col === c ? "active" : ""} onClick={() => setCol(c)}>
                {c} <span>{n}</span>
              </button>
            );
          })}
        </div>
        {col !== "All" && <p className="tesmy__colsub">{tesmy.collections.find((c) => c.title === col)?.subtitle}</p>}

        <ul className="tesmy__grid">
          {list.map((p) => (
            <li key={p.name} className="tesmy__card">
              <div className="tesmy__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={`TESMY ${p.name}`} loading="lazy" width={800} height={800} />
                <span className="tesmy__badge">Coming soon</span>
              </div>
              <p className="tesmy__cat">{p.collection}</p>
              <h3>{p.name}</h3>
              <p className="tesmy__line">{p.headline}</p>
              <p className="tesmy__desc">{p.description}</p>
            </li>
          ))}
        </ul>
        <p className="tesmy__note">Packaging shown is a concept; final products and availability are subject to approval.</p>
      </div>

      <div id="tesmy-partner" className="tesmy__partner split">
        <div data-reveal>
          <p className="eyebrow">Distribution &amp; trade enquiries</p>
          <h2>Grow with TESMY</h2>
          <p className="lead">{tesmy.distribution}</p>
        </div>
        <div data-reveal>
          <ContactForm kind="distributor" />
        </div>
      </div>
    </div>
  );
}
