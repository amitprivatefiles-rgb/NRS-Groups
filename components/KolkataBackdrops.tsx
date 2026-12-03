"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const PHOTOS = 7; // public/images/kolkata/1.jpg … 7.jpg

// Numbers the light (white / cream) sections of the page so their Kolkata
// backdrops zigzag strictly left, right, left… and cycle through every photo,
// whatever dark sections sit between them. CSS reads data-kolkata / data-side.
export default function KolkataBackdrops() {
  const pathname = usePathname();
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section.section:not(.section--dark)");
    sections.forEach((s, i) => {
      s.dataset.kolkata = String((i % PHOTOS) + 1);
      s.dataset.side = i % 2 === 0 ? "right" : "left";
    });
  }, [pathname]);
  return null;
}
