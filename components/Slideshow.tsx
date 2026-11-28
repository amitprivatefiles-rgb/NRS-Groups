"use client";

import { Children, useEffect, useState, type ReactNode } from "react";

// Cross-fading slideshow. Slides are rendered on the server (so photo slots
// keep working) and passed in as children; this only switches which is shown.
export default function Slideshow({
  children,
  captions,
  interval = 4500,
  className = "",
}: {
  children: ReactNode;
  captions: string[];
  interval?: number;
  className?: string;
}) {
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => clearTimeout(t);
  }, [active, paused, interval, slides.length]);

  return (
    <div
      className={`slideshow ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`slideshow__slide${i === active ? " is-active" : ""}`}
          aria-hidden={i !== active}
          aria-roledescription="slide"
        >
          {slide}
        </div>
      ))}
      <p className="slideshow__caption" aria-live="polite">
        {captions[active]}
      </p>
      <div className="slideshow__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === active ? "is-active" : ""}
            aria-label={`Show ${captions[i]}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
