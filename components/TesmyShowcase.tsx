"use client";

import { useState } from "react";
import { tesmy } from "@/lib/tesmy";

// TESMY product range on the Manufacturing page: brand intro, category tabs, product cards.
export default function TesmyShowcase() {
  const [cat, setCat] = useState<string>("All");
  const list = cat === "All" ? tesmy.products : tesmy.products.filter((p) => p.category === cat);
  return (
    <div className="tesmy">
      <div className="tesmy__head" data-reveal>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/tesmy/logo.png" alt="TESMY: Taste the happiness" className="tesmy__logo" width={400} height={151} />
        <div>
          <p className="eyebrow">Our first brand · {tesmy.company}</p>
          <h2>{tesmy.products.length} products, one promise: taste the happiness</h2>
          <p className="lead">{tesmy.intro}</p>
          <p className="tesmy__soon">
            <span>Coming soon</span> {tesmy.availability.replace(/^Coming soon to /i, "")}
          </p>
        </div>
      </div>

      <div className="tesmy__tabs" role="tablist" aria-label="TESMY product categories">
        {["All", ...tesmy.categories].map((c) => {
          const n = c === "All" ? tesmy.products.length : tesmy.products.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "active" : ""} onClick={() => setCat(c)}>
              {c} <span>{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="tesmy__grid">
        {list.map((p) => (
          <li key={p.name} className="tesmy__card">
            <div className="tesmy__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={`TESMY ${p.name}`} loading="lazy" width={480} height={641} />
            </div>
            <p className="tesmy__cat">{p.category}</p>
            <h3>{p.name}</h3>
            <p className="tesmy__line">{p.headline}</p>
            <p className="tesmy__desc">{p.description}</p>
          </li>
        ))}
      </ul>
      <p className="tesmy__note">Product visuals are concepts; final packs and availability are subject to approval.</p>
    </div>
  );
}
