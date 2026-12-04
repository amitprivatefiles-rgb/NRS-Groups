// NRS Business Centre page content, from the client's "NRS Website Content" document.
export const businessCentre = {
  company: "NRS Business Centre Private Limited",
  tagline: "Your Office. Your Time. Your Growth.",
  introTitle: "Ready-to-move offices in Kolkata",
  intro:
    "Move in. Plug in. Start working. NRS Business Centre offers ready-to-use office spaces in Salt Lake Sector V, Kolkata, with flexible rental terms designed around your business needs. Choose a daily, monthly or annual arrangement, or enquire about a customised duration.",
  about:
    "An NRS Group enterprise, NRS Business Centre Private Limited provides plug-and-play workspace solutions for entrepreneurs, startups, professionals, expanding teams and established businesses. Our approach makes it easier to establish a professional workplace without setting up an office from scratch.",
  locations: [
    {
      name: "Shaila Towers",
      body: "Establish your business at Shaila Towers in the established commercial district of Sector V. Explore ready-to-use office options and rental durations suited to your team.",
      address: "Plot J1/16, EP & GP Block, Sector V, Salt Lake, Kolkata, West Bengal 700091",
      image: "/images/business-centre/shaila-towers.jpg",
      map: "https://maps.google.com/?q=Shaila+Towers+J1/16+EP+GP+Block+Sector+V+Salt+Lake+Kolkata",
    },
    {
      name: "Globsyn Crystals",
      body: "Discover flexible workspace options at Globsyn Crystals, in the heart of Kolkata's IT and business district. Enquire about office configurations and terms that match your requirements.",
      address: "XI–11 & 12, EP Block, Sector V, Bidhannagar, Kolkata, West Bengal 700091",
      image: "/images/business-centre/globsyn-crystals.jpg",
      map: "https://maps.google.com/?q=Globsyn+Crystals+EP+Block+Sector+V+Kolkata",
    },
  ],
  solutions: [
    { title: "Workstations", body: "A professional desk-based workspace for individuals and teams." },
    { title: "Private offices", body: "Enquire about dedicated cabins and team office configurations." },
    { title: "Managed office spaces", body: "Discuss a ready-to-use office arrangement based on your team size." },
    { title: "Flexible rental plans", body: "Daily, monthly, annual and customised durations, subject to availability." },
  ],
  amenities: ["Fully furnished", "High-speed Wi-Fi", "Air-conditioned", "Power backup", "Reception & guest support", "Meeting rooms"],
  posters: [
    { src: "/images/business-centre/poster-1.jpg", alt: "NRS Business Centre at Shaila Towers: plug & play office spaces for daily, monthly and yearly rental" },
    { src: "/images/business-centre/poster-2.jpg", alt: "NRS Business Centre: your office, your time, your growth. Ready-to-move workstations" },
    { src: "/images/business-centre/poster-3.jpg", alt: "NRS Business Centre: plug & play office spaces at a prime business address in Kolkata" },
    { src: "/images/business-centre/poster-4.jpg", alt: "NRS Business Centre: fully furnished office with AC, Wi-Fi, power backup, housekeeping and meeting room" },
  ],
  seoTitle: "NRS Business Centre | Plug & Play Offices in Salt Lake Sector V, Kolkata",
  seoDescription:
    "Explore flexible ready-to-move office spaces at Shaila Towers and Globsyn Crystals in Kolkata. Enquire for daily, monthly and annual rental options.",
};

// "#bc-site-visit" style anchors: the intro buttons jump to the enquiry form and preselect the enquiry type.
export const presetHash = (t: string) => "bc-" + t.toLowerCase().replace(/^(book a |request a |check )/, "").replace(/\s+/g, "-");
