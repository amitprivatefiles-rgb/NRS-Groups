import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NRS Group | Hotels, Restaurants & Real Estate in Kolkata",
    template: "%s | NRS Group",
  },
  description:
    "NRS Group, Kolkata: NRS Royal Palace Puri, Bistro Y, HakkaLand and more hotels and restaurants, plus construction and real estate. Invest in NRS Royal Heritage, Tarapith and NRS Pavilion, New Town.",
  openGraph: {
    title: "NRS Group",
    description: "Hospitality, food & dining, real estate, manufacturing and entertainment. Invest with NRS Group.",
    type: "website",
    locale: "en_IN",
    siteName: "NRS Group",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "NRS Group" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og.jpg"] },
  keywords: ["NRS Group", "NRS Group Kolkata", "NRS Royal Palace Puri", "Bistro Y Sector V", "HakkaLand Madhyamgram", "NRS Royal Heritage Tarapith", "NRS Pavilion New Town", "hotels in Puri", "invest in hotels Kolkata"],
};

export const viewport: Viewport = {
  themeColor: "#0f1b2d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Lets CSS hide scroll-reveal content only when JS will reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
