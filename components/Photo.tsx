import { existsSync, readFileSync } from "fs";
import type { CSSProperties } from "react";
import path from "path";
import type { ArtKind } from "@/lib/content";
import Art from "./Art";

// Image slot. If the file exists under /public it is shown; otherwise a
// designed illustration fills the slot so layouts never look empty.
// Drop real photos at the same path (see public/images/README.md) and they
// appear on the next build.
export default function Photo({
  src,
  alt,
  art,
  className = "",
  priority,
}: {
  src: string;
  alt: string;
  art: ArtKind;
  className?: string;
  priority?: boolean;
}) {
  const exists = existsSync(path.join(process.cwd(), "public", src));
  return (
    <div className={`photo ${className}`}>
      {exists ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" />
      ) : (
        <Art kind={art} />
      )}
    </div>
  );
}

export function hasBrandLogo(slug: string) {
  return existsSync(path.join(process.cwd(), "public", `/images/brands/${slug}/logo.png`));
}

export function hasPublicFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

// Brand logo (light artwork, for dark backgrounds). Renders nothing if absent.
export function BrandLogo({
  slug,
  name,
  className = "",
  balanced,
}: {
  slug: string;
  name: string;
  className?: string;
  balanced?: boolean;
}) {
  const src = `/images/brands/${slug}/logo.png`;
  const file = path.join(process.cwd(), "public", src);
  if (!existsSync(file)) return null;
  // `balanced`: give every logo the same visual area, so a wide wordmark and a
  // round badge look equally sized side by side.
  let style: CSSProperties | undefined;
  if (balanced) {
    const buf = readFileSync(file);
    const ratio = buf.readUInt32BE(16) / buf.readUInt32BE(20); // PNG width / height
    style = { "--logo-h": (1 / Math.sqrt(ratio)).toFixed(3) } as CSSProperties;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={`${name} logo`}
      className={`brand-logo ${balanced ? "brand-logo--balanced " : ""}${className}`}
      style={style}
      loading="lazy"
    />
  );
}
