// All site copy lives here so it can be updated after the client meeting
// without touching layout code.
//
// `confirmed: false` marks facts that came from third-party sources (registry
// aggregators, OTA listings) and still need sign-off from NRS Group. Anything
// unconfirmed is hidden from the public site until it is flipped to true.

export const FOUNDED_YEAR = 2014;

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
export const numberWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

export type ArtKind = "palace" | "glass" | "lantern" | "tower" | "mangrove" | "skyline" | "compass";

// "Who we are" slideshow on the home page, in display order. A slide whose
// photo is missing shows a gold illustration until the JPG is added.
export const introSlides: { src: string; caption: string; art: ArtKind }[] = [
  // One real photo per outlet: head office first, then hotels, restaurants, entertainment.
  { src: "/images/home/slides/shaila-tower.jpg", caption: "Head office · Shaila Tower, Sector V", art: "skyline" },
  { src: "/images/brands/nrs-royal-palace/cover.jpg", caption: "NRS Royal Palace, Puri", art: "palace" },
  { src: "/images/brands/nrs-hillton/cover.jpg", caption: "NRS Hillton, New Digha", art: "palace" },
  { src: "/images/brands/nrs-norling-retreat/cover.jpg", caption: "NRS Norling Retreat, Darjeeling", art: "skyline" },
  { src: "/images/brands/nrs-kingston/cover.jpg", caption: "NRS Kingston, Gangtok", art: "skyline" },
  { src: "/images/brands/nrs-royal-grand/cover.jpg", caption: "NRS Royal Grand, Noida", art: "skyline" },
  { src: "/images/brands/bistro-y/cover.jpg", caption: "Bistro Y, Sector V", art: "glass" },
  { src: "/images/brands/hakkaland/cover.jpg", caption: "HakkaLand, Madhyamgram", art: "lantern" },
  { src: "/images/brands/shradha/cover.jpg", caption: "Shradha, NRS Royal Palace, Puri", art: "glass" },
  { src: "/images/brands/sin-city/cover.jpg", caption: "Sin City, Sector V · Opening soon", art: "glass" },
];

export const group = {
  name: "NRS Group",
  legalLine: "NRS Hospitality Private Limited · GSTIN 21AAHCN2872F1ZQ",
  tagline: "Hospitality · Food & Dining · Real Estate · Entertainment · Manufacturing",
  intro:
    "A Kolkata-based group founded by Mr. Ravinandan Prasad Verma, with 500+ people across hotels, restaurants, business centres, construction, real estate and entertainment in six cities.",
  description:
    "A highly reputed corporate group that has made a strong footprint in various sectors.",
  vision:
    "To be accredited as one of the esteemed organizations whose hunger for excellence is proven by the quality of their service and whose thirst for betterment keeps it a step ahead of the rest of its competitors.",
  mission:
    "To act collectively as a group so that all the business wings can have maximum benefits from our passionate effort. The target is always to provide state-of-the-art services to the clients where quality is the first priority.",
  // Brand philosophy (brochure).
  brandPhilosophy:
    "Quality services demand quality people. With this mindset, we spearhead our brands to those who strive for quality and strengthen us to deliver world-class services. We take every piece of feedback to heart and work towards performing better.",
  philosophy: "Zindagi Mein Khush Raho",
  philosophyMeaning: "Be happy in life.",
  // Source: brochure, "Meet the Founder": his life mantra.
  philosophyBy: "Life mantra of Mr. Ravinandan Prasad Verma",
  // Founding year (brochure: NRS Group founded in 2014).
  established: String(FOUNDED_YEAR),
  story: [
    "Gone are the days when one had to belong to a traditional business family to run a business. With passion, dedication and hard work, along with modern strategies, big things can be achieved in a short time.",
    "With this mindset, NRS Group was founded by Mr. Ravinandan Prasad Verma in 2014 with NRS Business Centre Private Limited. Within a few years it set its wings into business centres, hospitality, real estate, stock markets and entertainment, a diversified group headquartered in Kolkata.",
    "With an extended family of more than 500 people, NRS Group is present in Kolkata, Puri, New Digha, Darjeeling, Gangtok and Noida. Building trust is at the heart of every business, and the whole team strives to build enduring bonds with its people.",
  ],
  // Brochure: future plan.
  futurePlan:
    "NRS Group's future plan is 10–15 chains of hotels and restaurants, and a sustainable future built on multiple real estate projects across the nation.",
  team: {
    size: "500+",
    intro:
      "Team NRS is dedicated to helping clients achieve their objectives, creating an innovative environment and making a difference. Today we are a team of 500 specialised, well-trained people.",
    motto: "No work is too difficult.",
    body: "Every employee is trained to deliver with the philosophy that no work is too difficult. They are eager to assist guests and well equipped to handle even the most difficult and unforeseen challenges, building warm, long-lasting relationships.",
  },
  // Brochure: "Making an Impact".
  impact: [
    {
      title: "COVID-19 relief",
      body: "During the pandemic, NRS Group distributed food to 500–800 people in Newtown and Salt Lake, Kolkata.",
    },
    {
      title: "Children's health & education",
      body: "We distribute food, medicine, books and stationery at an orphanage for children living with AIDS, because children are the building blocks of tomorrow's India.",
    },
  ],
  cities: ["Kolkata", "Puri", "Darjeeling", "Gangtok", "Digha", "Noida"],
  values: [
    {
      title: "Quality first",
      body: "Every guest, diner and partner should get state-of-the-art service. Quality is the first priority in every business.",
    },
    {
      title: "Quality people",
      body: "Quality services demand quality people. We hire, train and keep teams who take pride in hospitality.",
    },
    {
      title: "One group",
      body: "Each business wing supports the others. The construction arm builds, hospitality operates and food & dining serves.",
    },
    {
      title: "Built to last",
      body: "We build on land the group holds and grow one property at a time, for the long term.",
    },
  ],
};

export const contact = {
  // From the NRS GROUP Google Maps listing.
  addressLines: ["Shaila Tower, 6th Floor, Room 603", "J-1/16, EP & GP Block, Sector V", "Salt Lake, Kolkata 700091"],
  phone: "+91 70444 70888",
  phoneHref: "tel:+917044470888",
  email: "info@nrsgroups.in",
  hours: "Monday – Saturday, 10:00 AM – 7:00 PM",
  mapUrl: "https://maps.google.com/?q=Shaila+Tower+Salt+Lake+Kolkata",
  // WhatsApp chat with the director (client note).
  whatsappHref: "https://wa.me/917044470888?text=" + encodeURIComponent("Hello, I would like to speak with the director of NRS Group."),
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nrsgroup" },
    { label: "Facebook", href: "https://www.facebook.com/nrsgroupkolkata" },
    { label: "YouTube", href: "https://www.youtube.com/@nrsgroup2024" },
  ],
};

export type VerticalKey = "hospitality" | "food" | "realestate" | "construction" | "manufacturing" | "leisure" | "business";

export type Vertical = {
  key: VerticalKey;
  slug: string;
  title: string;
  company: string;
  body: string;
  headline: string;
  long: string[];
  points: { title: string; body: string }[];
  brandSlugs: string[];
  art: ArtKind;
  image: string;
  // Brand logo shown on a white plate in the page banner.
  logo?: { src: string; alt: string };
  // Caption under the Overview photo (e.g. which project it shows).
  photoCaption?: { title: string; text: string; href?: string };
};

export const verticals: Vertical[] = [
  {
    key: "hospitality",
    slug: "hospitality",
    title: "Hospitality",
    company: "NRS Hospitality Private Limited · Verma Holiday Hotel & Resorts (OPC) Private Limited",
    body: "Hotels in pilgrimage and leisure destinations: NRS Royal Palace in Puri, NRS Hillton in New Digha, NRS Norling Retreat in Darjeeling, NRS Kingston in Gangtok and NRS Royal Grand in Noida.",
    headline: "Hotels where the setting is memorable and the service more so",
    long: [
      "Hospitality is the heart of NRS Group. NRS Hospitality Private Limited was set up in 2020 and opened the group's flagship, NRS Royal Palace, on Puri's New Marine Drive the same year.",
      "Xenia, the ancient Greek idea of hospitality, means guest-friendship rooted in generosity and reciprocity. Taking inspiration from it, NRS Hospitality strives to give guests heartfelt service and build trust that works for both sides.",
      "Today the group runs hotels by the sea in Puri and New Digha, in the hills of Darjeeling and Gangtok, and in Noida near Delhi, places people already travel to, so every property starts with steady demand.",
      "Next comes the group's largest project yet, NRS Royal Heritage, a Rajasthani-style mahal hotel at Tarapith.",
    ],
    points: [
      { title: "Destination-led", body: "Hotels in Puri, New Digha, Darjeeling, Gangtok and Noida, with Tarapith next." },
      { title: "Full-service", body: "Rooms, restaurants, banquets and lawns under one roof." },
      { title: "Events & weddings", body: "Halls and lawns for family functions, weddings and corporate meetings." },
      { title: "In-house delivery", body: "Built by our construction arm and run by our own hospitality team." },
    ],
    brandSlugs: ["nrs-royal-palace", "nrs-hillton", "nrs-norling-retreat", "nrs-kingston", "nrs-royal-grand"],
    art: "palace",
    image: "/images/verticals/hospitality.jpg",
  },
  {
    key: "food",
    slug: "food-and-dining",
    title: "Food & Dining",
    company: "Bistro-Y Foods Private Limited · Buono Gusto Foods Private Limited (HakkaLand)",
    body: "Restaurants, bars and hotel dining: Bistro Y in Salt Lake, HakkaLand in Madhyamgram, and Shradha and Bistro Y at NRS Royal Palace, Puri.",
    headline: "Restaurants and bars Kolkata keeps coming back to",
    long: [
      "Food was the group's first business. Bistro-Y Foods Private Limited started in 2013, and Buono Gusto Foods Private Limited, the company behind the HakkaLand brand, followed in 2020.",
      "Today the group runs Bistro Y, a live-music restro pub in Salt Lake Sector V, and HakkaLand, a Chinese, Thai and tandoori restaurant and bar in Madhyamgram. In Puri it runs the restaurants of NRS Royal Palace: Shradha, the multi-cuisine family restaurant; a second Bistro Y; and The Terrace, open-air rooftop dining over the sea.",
    ],
    points: [
      { title: "Restro-bars", body: "Cocktails, live music and food designed for evenings out." },
      { title: "Family dining", body: "Multi-cuisine menus for families, friends and celebrations." },
      { title: "Hotel F&B", body: "All-day dining, rooftop restaurants and banquet catering." },
      { title: "Loved by guests", body: "Bistro Y is rated 4.6 from over 2,751 reviews." },
    ],
    brandSlugs: ["bistro-y", "hakkaland", "shradha", "the-terrace"],
    art: "glass",
    image: "/images/verticals/food.jpg",
  },
  {
    key: "construction",
    slug: "construction-and-real-estate",
    title: "Construction & Real Estate",
    company: "Realtiven Construction Private Limited (NRS Construction)",
    body: "We hold the land and build on it: residential and commercial spaces, the group's property holdings, and NRS Royal Heritage at Tarapith.",
    headline: "We hold the land, and we build what we run",
    long: [
      "NRS Construction builds and develops for the group and for home buyers, on land held within the group. The Tarapith hotel, for example, is being built on 66 decimal of land: 45.5 decimal the family has long held, plus 20.5 decimal of adjoining land.",
      "NRS Construction (Realtiven Construction Private Limited) strives to provide luxurious and wholesome living, with residential and commercial spaces that beautify the city's skyline, and the best of design, aesthetics, technology and architecture.",
      "We create homes that are part of a neighbourhood. Our Classic Homes help buyers find their dream lifestyle, using rich insight into customer preferences. Our aim is to be a leading real estate developer known for quality, technical competence and customer satisfaction.",
      "Because land and construction are in-house, NRS controls quality, cost and timelines from the land itself to the finishing. Realtiven is now building NRS Royal Heritage, the group's Rajasthani-style mahal hotel at Tarapith.",
      "In New Town, NRS Pride, NRS Construction's premium 2, 3 and 4 BHK apartments near Axis Mall, is sold out.",
    ],
    points: [
      { title: "Long-term land", body: "Land held for years before it is developed, so projects start without acquisition risk." },
      { title: "Quality control", body: "One team accountable from design to handover." },
      { title: "Cost discipline", body: "No external contractor margin on group projects." },
      { title: "Now building", body: "NRS Royal Heritage, Tarapith: 60 rooms, banquet hall and lawn." },
    ],
    brandSlugs: [],
    art: "tower",
    image: "/images/verticals/construction.jpg",
    logo: { src: "/images/brand/realtiven-logo.png", alt: "Realtiven, Apna Ghar: NRS Construction" },
    photoCaption: {
      title: "NRS Pride · Sold out",
      text: "Street No. 244, CA-72, Action Area 1C, New Town, Kolkata · 2 minutes from Axis Mall",
      href: "/projects/nrs-pride",
    },
  },
  {
    key: "manufacturing",
    slug: "manufacturing",
    title: "Manufacturing",
    company: "NRS Manufacturing and Packaging Private Limited",
    body: "TESMY, Taste the happiness: 22 Indian snacks, coming soon to towns and villages across India.",
    headline: "TESMY: Taste the happiness",
    long: [
      "NRS Manufacturing and Packaging Private Limited is the group's newest company, taking NRS from services into consumer products.",
      "Its first brand is TESMY: familiar Indian snack favourites, playful crunchy bites, traditional namkeen and roasted tea-time snacks, made to make everyday snack moments happier for families.",
      "The range of 22 snacks is coming soon to Tier 2 and Tier 3 cities, villages and semi-urban townships, where good, affordable packaged snacks are needed most.",
    ],
    points: [
      { title: "22 snacks", body: "Chips, puffs, rings and popcorn; namkeen, dal and peanuts; namak para, makhana and roasted poha." },
      { title: "Made for Bharat", body: "Launching first in Tier 2 & 3 cities, villages and semi-urban townships." },
      { title: "Desi favourites", body: "Aloo bhujia, Bengali jhal chanachur, masala peanuts, mathri, makhana and more." },
      { title: "Zindagi Mein Khush Raho", body: "The group's life mantra, in every pack." },
    ],
    brandSlugs: [],
    art: "skyline",
    image: "/images/verticals/manufacturing.jpg",
  },
  {
    key: "leisure",
    slug: "leisure",
    title: "Entertainment & Leisure",
    company: "NRS Dream Entertainment Private Limited · Eco Amusement Dam Park Private Limited",
    body: "Sin City, a new night club in Sector V, and leisure experiences for families and travellers.",
    headline: "Nights to remember, days out for families",
    long: [
      "NRS Dream Entertainment brings Sin City to Kolkata: a new night club in Sector V with non-stop music, multi-cuisine food and a waterside setting.",
      "Eco Amusement Dam Park Private Limited, founded in 2019, is the group's leisure and amusement venture.",
      "Leisure works alongside hospitality: places where families spend the day add to the reasons to stay the night.",
    ],
    points: [
      { title: "Sin City", body: "A new night club in Sector V. Let the Sin begin." },
      { title: "Family leisure", body: "Experiences designed for all ages." },
      { title: "Tourism synergy", body: "Adds to the group's hospitality destinations." },
      { title: "Since 2019", body: "Part of the group's diversification." },
    ],
    brandSlugs: ["sin-city"],
    art: "glass",
    image: "/images/verticals/leisure.jpg",
  },
  {
    key: "business",
    slug: "business-services",
    title: "Business Services",
    company: "NRS Business Centre Private Limited",
    body: "Premium serviced office infrastructure and business support in Salt Lake Sector V, the group's first company.",
    headline: "The corporate backbone of the group",
    long: [
      "NRS Business Centre Private Limited was incorporated in 2014 in Salt Lake Sector V, Kolkata's IT and business district.",
      "NRS Business Centre is a provider of premium serviced office infrastructure. Seeing a gap in the service, flexibility and transparency on offer in the business-centre market, it set out to give business owners world-class infrastructure, business support services and value-engineered products.",
      "Its workspaces are well equipped with facilities that care for people's physical and mental well-being, fully functional and hassle-free. It is also the corporate home of NRS Group.",
    ],
    points: [
      { title: "Prime location", body: "Salt Lake Sector V, Kolkata's business district." },
      { title: "Business-centre solutions", body: "Workspace and support services for companies." },
      { title: "Group HQ", body: "Finance, administration and strategy for every vertical." },
      { title: "Since 2014", body: "The company the group grew from." },
    ],
    brandSlugs: [],
    art: "compass",
    image: "/images/verticals/business.jpg",
  },
];

export const companies = [
  { name: "Bistro-Y Foods Private Limited", year: "2013", sector: "Food & dining · Bistro Y" },
  { name: "NRS Business Centre Private Limited", year: "2014", sector: "Business services" },
  { name: "Realtiven Construction Private Limited", year: "2019", sector: "Construction" },
  { name: "Eco Amusement Dam Park Private Limited", year: "2019", sector: "Leisure" },
  { name: "NRS Hospitality Private Limited", year: "2020", sector: "Hotels & hospitality" },
  { name: "Buono Gusto Foods Private Limited", year: "2020", sector: "Food & dining · brand: HakkaLand" },
  { name: "NRS Dream Entertainment Private Limited", year: "2022", sector: "Entertainment · Sin City" },
  { name: "Verma Holiday Hotel & Resorts (OPC) Private Limited", year: "2023", sector: "Hotels & resorts" },
  { name: "NRS Manufacturing and Packaging Private Limited", year: "New", sector: "Manufacturing · TESMY" },
];

export type BrandSection = { title: string; items: { name: string; detail: string }[] };

export type Brand = {
  slug: string;
  name: string;
  vertical: "Hospitality" | "Food & Dining" | "Entertainment";
  art: ArtKind;
  location: string;
  address?: string;
  since?: string;
  summary: string;
  description: string[];
  facts: { value: string; label: string }[];
  highlights: string[];
  sections: BrandSection[];
  phone?: string;
  hours?: string;
  url?: string;
  gallery?: string[];
  photoNote?: string;
  // Shown next to the location, e.g. "Temporarily closed".
  status?: string;
  // Listed only on the Food & Dining page (and its own page), not in menus, footer or other lists.
  foodPagesOnly?: boolean;
  confirmed: boolean;
};

export const brands: Brand[] = [
  {
    slug: "nrs-royal-palace",
    name: "NRS Royal Palace",
    vertical: "Hospitality",
    art: "palace",
    location: "Puri, Odisha",
    address: "New Marine Drive Road, Baliapanda, Puri, Odisha 752001",
    since: "2020",
    summary:
      "The group's flagship: a sea-facing palace hotel with a hand-carved cream facade and three gilded domes on Puri's New Marine Drive.",
    description: [
      "NRS Royal Palace faces the Bay of Bengal on Puri's New Marine Drive. Its four storeys sit behind a hand-carved cream facade topped with three gilded domes.",
      "Guests come for the sea, the Jagannath Temple and the beach. They stay for the service, the three restaurants and the event spaces, which host weddings, family functions and corporate meetings.",
    ],
    facts: [
      { value: "≈52", label: "Rooms" },
      { value: "4", label: "Storeys" },
      { value: "3", label: "Restaurants" },
      { value: "200", label: "Guests on the lawn" },
    ],
    highlights: ["Infinity swimming pool", "Sea-facing balcony & terrace", "Bar & royal hookah", "Multi-cuisine restaurant", "Lush green lawn", "Conference hall & board room"],
    sections: [
      {
        title: "Dining",
        items: [
          { name: "Shradha", detail: "The hotel's all-day restaurant" },
          { name: "Bistro Y", detail: "The group's signature restro-bar concept" },
        ],
      },
      {
        title: "Events & meetings",
        items: [
          { name: "Aamantran Hall", detail: "Banquet hall for up to 120 guests" },
          { name: "Darbar Hall", detail: "Board room for meetings" },
          { name: "The Lawn", detail: "6,700 sq ft of open lawn for up to 200 guests" },
        ],
      },
    ],
    phone: "+91 70444 70888",
    url: "https://nrsroyalpalace.com",
    gallery: ["The palace by night", "Sea-facing rooms", "The rooftop", "Weddings on the lawn", "The pool"],
    confirmed: true,
  },
  {
    slug: "bistro-y",
    name: "Bistro Y",
    vertical: "Food & Dining",
    art: "glass",
    location: "Salt Lake, Kolkata",
    address: "J1/16, EP & GP Block, Sector V, Salt Lake, Kolkata",
    since: "2013",
    summary:
      "A neon-lit restro pub in Sector V serving cocktails and Mughlai- and Bengali-inspired food, with live jazz, acoustic and DJ nights.",
    description: [
      "Bistro Y is the group's first food brand, run by Bistro-Y Foods Private Limited, founded in 2013, a year before NRS Business Centre.",
      "In the middle of Sector V, its neon-lit room serves the office crowd at lunch and turns into a live-music venue at night, with jazz, acoustic sets and DJs.",
    ],
    facts: [
      { value: "4.6★", label: "Guest rating" },
      { value: "2,751+", label: "Reviews" },
      { value: "12", label: "Hours open daily" },
      { value: "Live", label: "Music nights" },
    ],
    highlights: ["Craft cocktails", "Mughlai & Bengali-inspired food", "Live music", "Neon-lit lounge"],
    sections: [
      {
        title: "The experience",
        items: [
          { name: "Bar", detail: "Signature cocktails and a full bar" },
          { name: "Kitchen", detail: "Mughlai and Bengali-inspired plates" },
          { name: "Stage", detail: "Jazz, acoustic and DJ nights" },
        ],
      },
    ],
    hours: "12 PM – 12 AM, daily",
    url: "https://bistrobars.com",
    gallery: ["Cocktails at the bar", "The kitchen team", "Seekh kebabs", "Signature plates"],
    photoNote: "Photographed at Bistro Y, Sector V.",
    confirmed: true,
  },
  {
    slug: "hakkaland",
    name: "HakkaLand",
    vertical: "Food & Dining",
    art: "lantern",
    location: "Madhyamgram, Kolkata",
    address: "5th Floor, Star Mall, Jessore Road, Madhyamgram, Kolkata 700129",
    summary: "A restaurant and bar serving Chinese, Thai and tandoori food and sizzlers.",
    description: [
      "HakkaLand is a brand of Buono Gusto Foods Private Limited, an NRS Group company. It brings Indo-Chinese, Thai and tandoori food to North Kolkata, with sizzlers as the house speciality and a full bar.",
      "It is on the fifth floor of Star Mall on Jessore Road, a regular stop for families, friends and celebrations.",
    ],
    facts: [
      { value: "4.2★", label: "Rating on District" },
      { value: "₹1,000", label: "For two (approx.)" },
      { value: "3", label: "Cuisines" },
      { value: "Full", label: "Bar" },
    ],
    highlights: ["Chinese & Thai", "Tandoor", "Sizzlers", "Full bar"],
    sections: [
      {
        title: "On the menu",
        items: [
          { name: "Chinese & Thai", detail: "Indo-Chinese favourites and Thai curries" },
          { name: "Tandoor", detail: "Kebabs and tandoori from the clay oven" },
          { name: "Sizzlers", detail: "The house speciality" },
        ],
      },
    ],
    phone: "+91 74399 91345",
    hours: "12 noon – 11 PM, daily",
    url: "https://hakkaland.vercel.app",
    gallery: ["The dining room", "Sizzlers", "The bar", "Chinese & Thai"],
    confirmed: true,
  },
  {
    slug: "shradha",
    name: "Shradha",
    vertical: "Food & Dining",
    art: "glass",
    location: "NRS Royal Palace, Puri",
    address: "NRS Royal Palace, New Marine Drive Road, Baliapanda, Puri, Odisha 752001",
    summary: "The multi-cuisine family restaurant at NRS Royal Palace, with buffets for every meal and Odia, Bengali and pan-Indian plates.",
    description: [
      "Shradha is the all-day family restaurant at NRS Royal Palace, Puri, under a coffered ceiling with hand-painted panels.",
      "It serves a buffet for breakfast, lunch and dinner alongside an à la carte menu of Odia classics, Bengali seafood and pan-Indian plates, for hotel guests and visitors alike.",
    ],
    facts: [
      { value: "4.6★", label: "Google rating" },
      { value: "Buffet", label: "Every meal" },
      { value: "Multi", label: "Cuisine" },
    ],
    highlights: ["Breakfast, lunch & dinner buffets", "Odia classics", "Bengali seafood", "Pan-Indian plates"],
    sections: [],
    phone: "+91 70444 70888",
    gallery: ["The dining hall", "The buffet", "Buffet service", "Family tables"],
    confirmed: true,
  },
  {
    slug: "the-terrace",
    foodPagesOnly: true,
    name: "The Terrace",
    vertical: "Food & Dining",
    art: "palace",
    location: "NRS Royal Palace, Puri",
    address: "Rooftop, NRS Royal Palace, New Marine Drive Road, Baliapanda, Puri, Odisha 752001",
    summary: "Open-air rooftop dining under the palace arches, looking over New Marine Drive and the Bay of Bengal.",
    description: [
      "The Terrace is the open-air rooftop of NRS Royal Palace: seating under carved arches and gilded domes, with the Bay of Bengal in front.",
      "Guests come up for evening sunsets, candle-lit dinners for two, and celebrations from birthdays to haldi ceremonies.",
    ],
    facts: [
      { value: "Rooftop", label: "Open air" },
      { value: "Sea", label: "View" },
      { value: "Evening", label: "Hours" },
    ],
    highlights: ["Sea-view rooftop", "Sunset dinners", "Private celebrations", "Haldi & birthday events"],
    sections: [],
    phone: "+91 70444 70888",
    gallery: ["Dinner for two", "The rooftop", "A toast at night", "Haldi on the terrace"],
    confirmed: true,
  },
  {
    slug: "nrs-hillton",
    name: "NRS Hillton Hotel",
    vertical: "Hospitality",
    art: "palace",
    location: "New Digha, West Bengal",
    status: "Temporarily closed",
    summary: "A sea-facing hotel in the heart of the beach town of Digha, beside the calm and serene waves of the Bay of Bengal.",
    description: [
      "Digha sits on the Bay of Bengal, one of West Bengal's best-loved beach towns. In the heart of New Digha, NRS Hillton stands beside calm and serene waves.",
      "Whether guests come for work or a holiday, the hotel offers luxury, convenience and connectivity, with warm, personal service that makes every stay memorable.",
    ],
    facts: [
      { value: "48", label: "Luxurious rooms" },
      { value: "Sea", label: "Facing rooms" },
      { value: "24×7", label: "Room service" },
      { value: "Pool", label: "Swimming pool" },
    ],
    highlights: ["Sea-facing rooms", "Swimming pool", "Conference room", "Sumptuous dining", "24×7 free Wi-Fi"],
    sections: [],
    confirmed: true,
  },
  {
    slug: "nrs-norling-retreat",
    name: "NRS Norling Retreat",
    vertical: "Hospitality",
    art: "skyline",
    location: "Darjeeling, West Bengal",
    status: "Temporarily closed",
    summary: "A hill retreat among tea gardens, overlooking the Kanchenjunga.",
    description: [
      "Set in the midst of the mountains, surrounded by tea gardens and overlooking the Kanchenjunga, NRS Norling Retreat has tastefully decorated rooms with modern amenities.",
      "Darjeeling Mall, Mahakal Temple and the Jhandi Dara sunset point are a stone's throw away, with easy access from Darjeeling railway station.",
    ],
    facts: [
      { value: "Valley", label: "View rooms" },
      { value: "Multi", label: "Cuisine restaurant" },
      { value: "24×7", label: "Room service" },
    ],
    highlights: ["Valley-view rooms", "Kanchenjunga views", "Multi-cuisine restaurant", "24×7 free Wi-Fi"],
    sections: [],
    confirmed: true,
  },
  {
    slug: "nrs-kingston",
    name: "NRS Kingston Hotel",
    vertical: "Hospitality",
    art: "skyline",
    location: "Gangtok, Sikkim",
    status: "Temporarily closed",
    summary: "Traditional Sikkimese architecture in the hills of Gangtok, with views of Mount Kanchenjunga.",
    description: [
      "Wake up to the magnificent view of Mount Kanchenjunga. Set amidst the hills of Gangtok, NRS Kingston is designed in authentic Sikkimese architecture, with every modern amenity, from banquets to a bar and lounge.",
      "Its banquets are curated for everything from professional conferences to personal parties, turning precious moments into lasting memories.",
    ],
    facts: [
      { value: "Mountain", label: "View rooms" },
      { value: "Rooftop", label: "Lounge" },
      { value: "Banquet", label: "For social events" },
    ],
    highlights: ["Rooftop lounge", "Mountain-view rooms", "Bar", "Banquet & conference room", "24×7 room service"],
    sections: [],
    confirmed: true,
  },
  {
    slug: "sin-city",
    name: "Sin City",
    vertical: "Entertainment",
    art: "glass",
    location: "Sector V, Kolkata · Opening soon",
    summary: "A new night club from NRS Group in Sector V, with non-stop music, multi-cuisine food and a pulsating waterside. Let the Sin begin.",
    description: [
      "Sin City is a new, exciting night club from NRS Group, opening in Sector V, Kolkata, with non-stop music and multi-cuisine food, beside a pulsating waterside.",
      "It's time to join the wildness: Sin City calls all the party lovers of Kolkata to make every night memorable and colourful.",
    ],
    facts: [
      { value: "Soon", label: "Opening" },
      { value: "Non-stop", label: "Music" },
      { value: "Multi", label: "Cuisine" },
    ],
    highlights: ["Night club", "Non-stop music", "Multi-cuisine", "Waterside"],
    sections: [],
    confirmed: true,
  },
  // Not in the brochure; keep hidden until confirmed.
  {
    slug: "nrs-royal-grand",
    name: "NRS Royal Grand",
    vertical: "Hospitality",
    art: "skyline",
    location: "Noida, Uttar Pradesh",
    status: "Temporarily closed",
    address: "Hazipur, Sector 104, Noida, Uttar Pradesh 201304",
    summary: "A 4-star business hotel in Sector 104, Noida, with 139 rooms, a banquet hall and a multi-cuisine restaurant.",
    description: [
      "NRS Royal Grand takes the group beyond the east: a 4-star business hotel in Sector 104, Noida, close to the city's offices and the Delhi–Noida expressway.",
      "Its 139 rooms, banquet hall and multi-cuisine restaurant serve business travellers, families and wedding parties, run to the same quality-first standard as every NRS hotel.",
    ],
    facts: [
      { value: "4★", label: "Business hotel" },
      { value: "139", label: "Rooms" },
      { value: "Banquet", label: "Hall" },
    ],
    highlights: ["139 rooms", "Banquet hall", "Multi-cuisine restaurant", "Business travellers & weddings"],
    sections: [],
    confirmed: true,
  },
];

// Home-page portfolio style: "cards" (compact, grouped) or "panels" (large, grouped). Client to choose.
export const portfolioStyle: "cards" | "panels" = "panels";

export const liveBrands = () => brands.filter((b) => b.confirmed);
// Brands shown in menus, footer, home, Brands page and cross-links.
export const listedBrands = () => liveBrands().filter((b) => !b.foodPagesOnly);

// Location line with any status note appended.
export const brandPlace = (b: Brand) => (b.status ? `${b.location} · ${b.status}` : b.location);

export type Project = {
  slug: string;
  name: string;
  art: ArtKind;
  location: string;
  status: string;
  summary: string;
  description: string[];
  facts: { value: string; label: string }[];
  milestones?: { label: string; state: "done" | "current" | "next" }[];
  why?: { title: string; body: string }[];
  featured?: boolean;
  comingSoon?: boolean;
  // Sold out: the page stays, but it is no longer listed as in development.
  soldOut?: boolean;
  // A one-page project sheet shown whole (not cropped), e.g. a floor-wise plan.
  factSheet?: { src: string; caption: string };
  logo?: { src: string; alt: string };
  posters?: boolean;
  // Design renders shown as a "Design preview" gallery (captions for gallery/1.jpg, 2.jpg, ...).
  renders?: string[];
};

export const projects: Project[] = [
  {
    slug: "tarapith",
    name: "NRS Royal Heritage, Tarapith",
    renders: ["Reception & lobby", "Multi-cuisine restaurant", "Entrance gate", "Grand lawn for up to 500 guests", "Swimming pool with deck & seating", "Banquet hall for events & weddings", "Deluxe room", "Premium room with balcony", "Building A", "Building B"],
    factSheet: {
      src: "/images/projects/tarapith/factsheet.jpg",
      caption: "Project at a glance: site plan, land details, project highlights and the main spaces of NRS Royal Heritage. Conceptual design; final drawings subject to approvals.",
    },
    art: "tower",
    location: "Tarapith, Birbhum, West Bengal",
    status: "Under construction",
    summary:
      "The group's largest project yet: a Rajasthani-style mahal heritage hotel with 60 rooms, a banquet hall and a grand lawn, built for the pilgrims and travellers who come to Tarapith all year.",
    description: [
      "Tarapith in Birbhum district is one of West Bengal's most visited temple towns, and pilgrims arrive there throughout the year. NRS Group is building NRS Royal Heritage, a landmark Rajasthani-style mahal there, with palace architecture, courtyards and jharokhas, to give them the standard of stay they find in the country's best city hotels.",
      "It is planned as two hotel buildings, A and B, with 30 rooms each (60 Deluxe and Premium rooms with balconies), a banquet hall with direct access to a grand lawn for up to 500 guests, a multi-cuisine restaurant beside the lobby, a swimming pool with deck and seating, and parking for 20 cars, all in Rajasthani mahal heritage architecture.",
      "The project land totals 66 decimal (about 28,749 sq ft): 45.5 decimal of existing land and 20.5 decimal of adjoining land. Construction has started through the group's own construction arm, Realtiven Construction, and the hotel is set to launch in January–February 2028, with full operations from February 2028.",
      "NRS Group is inviting investors and partners to join this project. Investment terms will be shared with interested investors.",
    ],
    facts: [
      { value: "60", label: "Guest rooms" },
      { value: "2", label: "Hotel buildings" },
      { value: "500", label: "Guests on the lawn" },
      { value: "2028", label: "Launch" },
    ],
    milestones: [
      { label: "Land held", state: "done" },
      { label: "Construction started", state: "done" },
      { label: "Structure in progress", state: "current" },
      { label: "Launch · Jan–Feb 2028", state: "next" },
      { label: "Operations · Feb 2028", state: "next" },
    ],
    why: [
      { title: "Year-round demand", body: "Tarapith is one of Bengal's most visited temple towns, and pilgrims arrive in every season." },
      { title: "Land in hand", body: "66 decimal of project land, most of it long held by the family, so there is little acquisition risk." },
      { title: "Built in-house", body: "Realtiven Construction, the group's own construction arm, is building the hotel." },
      { title: "Temple-town experience", body: "NRS already runs NRS Royal Palace in Puri, home of the Jagannath Temple." },
    ],
    featured: true,
  },
  {
    slug: "nrs-pavilion",
    name: "NRS Pavilion, New Town",
    art: "tower",
    location: "Hatisala, New Town, Kolkata",
    status: "In planning",
    summary:
      "A 3-star business-class hotel at Hatisala, New Town, West Bengal's new IT hub: 60 rooms, a 30 ft luxury club, banquet, conference rooms and a rooftop pool.",
    description: [
      "NRS Pavilion is a business-class hotel planned at Hatisala, New Town, Kolkata, the new IT hub of West Bengal, beside the campuses of TCS, Infosys and the Adani Group.",
      "It is designed for business travellers and companies: 60 high-tech rooms (36 Deluxe, 18 Executive and 6 Premium Suites), a luxury club with a 30 ft ceiling, a banquet hall for 80–120 guests, two conference rooms, a multi-cuisine restaurant, a rooftop pool and sky lounge, business offices, basement parking and a high-tech security setup.",
      "The land has been purchased, and the paperwork for construction, the civil structure and government approvals (NOC) is in process. Construction is planned to start in March 2028, with the hotel opening in April 2029.",
    ],
    facts: [
      { value: "60", label: "Rooms" },
      { value: "3★", label: "Business class" },
      { value: "30 ft", label: "Luxury club" },
      { value: "2029", label: "Opening" },
    ],
    milestones: [
      { label: "Land purchased", state: "done" },
      { label: "Paperwork & government NOC", state: "current" },
      { label: "Construction · Mar 2028", state: "next" },
      { label: "Opening · Apr 2029", state: "next" },
    ],
    why: [
      { title: "West Bengal's new IT hub", body: "Hatisala, New Town sits beside the campuses of TCS, Infosys and the Adani Group." },
      { title: "Built for business", body: "Conference rooms, business offices, a banquet hall and high-tech rooms for corporate stays." },
      { title: "A club in the city", body: "A double-height luxury club, multi-cuisine restaurant and rooftop pool & sky lounge." },
      { title: "Land in hand", body: "The land is purchased; approvals are in process before construction starts." },
    ],
    renders: [
      "NRS Pavilion: the building, with The Club, banquet hall and conference floors",
      "Lobby and reception",
      "The Club: 30 ft double-height luxury club",
      "Banquet hall for 80–120 guests",
      "Grand banquet setting",
      "Conference room for 12–16 guests",
      "Deluxe room",
      "Executive room with city view",
      "Rooftop swimming pool & sky lounge",
      "Basement parking",
    ],
    factSheet: {
      src: "/images/projects/nrs-pavilion/factsheet.jpg",
      caption: "Project at a glance: site plan, floor-wise plan (basement, ground, banquet & conference, luxury club, six room floors, rooftop), room categories and construction summary. Conceptual plan; final drawings subject to approvals.",
    },
  },
  {
    slug: "nrs-pride",
    name: "NRS Pride, New Town",
    logo: { src: "/images/brand/realtiven-logo.png", alt: "Realtiven, Apna Ghar: NRS Construction" },
    art: "tower",
    location: "Action Area 1C, New Town, Kolkata",
    status: "Sold out",
    soldOut: true,
    summary: "Premium 2, 3 and 4 BHK apartments by NRS Construction, two minutes from Axis Mall, New Town. All apartments are sold out.",
    description: [
      "NRS Pride is a premium residential building by NRS Construction (Realtiven Construction) in New Town, Kolkata: Street No. 244, CA-72, Action Area 1C, two minutes from Axis Mall.",
      "It offers 2, 3 and 4 BHK apartments built on the group's promise of better homes, one brick at a time. Every apartment has been booked: NRS Pride is sold out. Thank you to all our home buyers.",
      "For upcoming NRS Construction projects, call +91 74391 25858.",
    ],
    facts: [
      { value: "2–4", label: "BHK apartments" },
      { value: "100%", label: "Sold" },
      { value: "2 min", label: "From Axis Mall" },
      { value: "Sold out", label: "Status" },
    ],
    why: [
      { title: "Prime New Town", body: "Action Area 1C, two minutes from Axis Mall and close to the IT hub." },
      { title: "Built in-house", body: "Designed and built by NRS Construction, the group's own construction arm." },
      { title: "Homes for families", body: "2, 3 and 4 BHK layouts for growing families." },
      { title: "Sold out", body: "Every apartment is booked. Call +91 74391 25858 about upcoming NRS Construction projects." },
    ],
    renders: [],
    posters: true,
  },
  {
    slug: "coming-soon-2",
    name: "Coming Soon",
    art: "compass",
    location: "To be announced",
    status: "Coming soon",
    summary: "Another project in the NRS pipeline. Register your interest to hear first.",
    description: [],
    facts: [],
    comingSoon: true,
  },
];

// Real projects still in development (not placeholders, not sold out).
export const inDevelopment = () => projects.filter((p) => !p.comingSoon && !p.soldOut);

export const founder = {
  name: "Mr. Ravinandan Prasad Verma",
  short: "R. P. Verma",
  title: "Founder, Chairman & Managing Director",
  quote:
    "The target is always to provide state-of-the-art services to the clients where quality is the first priority.",
  bio: [
    "One of the youngest and most energetic entrepreneurs, Mr. Ravinandan Prasad Verma brings immense industry knowledge. After completing his education in Ranchi, Jharkhand, he moved to Kolkata and started as an employee in a boutique organisation. His mission was always to go one step further.",
    "He ventured into business opportunities of his own, and in 2014 formed NRS Business Centre Private Limited. The beginning of NRS Group paved the way for his vision, and since then he has never looked back.",
    "Construction and leisure followed in 2019, and in 2020 he opened the flagship NRS Royal Palace in Puri. Today NRS Group runs hotels in Puri, New Digha, Darjeeling, Gangtok and Noida, restaurants and a night club in Kolkata, and is building its largest project yet, NRS Royal Heritage, a Rajasthani-style mahal hotel at Tarapith.",
    "He believes in sharing smiles. His life mantra is \"Zindagi mein khush raho\".",
  ],
  principles: [
    "Quality is the first priority in every business.",
    "Quality services demand quality people.",
    "Each business wing should benefit the others.",
  ],
  timeline: [
    { year: "Early years", text: "Educated in Ranchi, Jharkhand; moves to Kolkata and starts as an employee in a boutique organisation" },
    { year: "2013", text: "Bistro-Y Foods, the group's first food venture" },
    { year: "2014", text: "NRS Business Centre Private Limited, Kolkata, the corporate backbone" },
    { year: "2019", text: "Realtiven Construction and Eco Amusement Dam Park" },
    { year: "2020", text: "NRS Hospitality, Buono Gusto Foods and the flagship NRS Royal Palace, Puri" },
    { year: "2023", text: "Verma Holiday Hotel & Resorts, a new hospitality brand" },
    { year: "Today", text: "Building NRS Royal Heritage, a 60-room heritage hotel at Tarapith" },
  ],
};

// Only figures confirmed from NRS's own sources. Add rooms/guests/staff after the meeting.
export function stats() {
  const years = new Date().getFullYear() - FOUNDED_YEAR;
  return [
    { value: `${years}+`, label: "Years of growth" },
    { value: "500+", label: "Team NRS" },
    { value: `${liveBrands().filter((b) => b.vertical === "Hospitality").length}`, label: "Hotels" },
    { value: `${group.cities.length}`, label: "Cities" },
  ];
}

export const investReasons = [
  {
    title: "A track record since 2014",
    body: "Over a decade of building and running businesses across hospitality, food, construction and real estate.",
  },
  {
    title: "Land already in hand",
    body: "NRS Royal Heritage at Tarapith is being built on 66 decimal of land, most of it long held by the family, so there is little land-acquisition risk.",
  },
  {
    title: "Built in-house",
    body: "Realtiven Construction, the group's own construction arm, builds the projects, giving direct control over quality and timelines.",
  },
  {
    title: "Proven operators",
    body: "The team that runs NRS Royal Palace, Bistro Y and HakkaLand will run the new properties.",
  },
];

export const investSteps = [
  { title: "Enquire", body: "Share your details and interests through the form." },
  { title: "Introductory call", body: "Our team calls you within two working days to understand your goals." },
  { title: "Meeting & site visit", body: "Meet the leadership and visit the project site." },
  { title: "Terms & agreement", body: "Agree the structure, then sign a formal agreement." },
];

export const investFaq = [
  {
    q: "Who can invest?",
    a: "Individuals and companies. We discuss each enquiry personally to find the right project and structure.",
  },
  {
    q: "What structures are possible?",
    a: "Depending on the project, we can discuss equity participation, fixed-return arrangements or partnerships. Final terms are agreed in writing.",
  },
  {
    q: "Is there a minimum investment?",
    a: "Ticket sizes vary by project and structure. Choose the range that suits you on the form, and our team will share the options.",
  },
  {
    q: "I have a business idea, not capital. Can I still reach out?",
    a: "Yes. Use the \"I have an idea\" form to pitch a venture in hospitality, food, real estate or leisure, especially one that could work alongside our existing businesses.",
  },
];

export const approach = [
  { step: "Hold", title: "Land & real estate", body: "The group holds land for the long term before it builds." },
  { step: "Build", title: "In-house construction", body: "Realtiven Construction builds every new property." },
  { step: "Operate", title: "Hospitality", body: "NRS Hospitality runs the hotels to one standard of service." },
  { step: "Serve", title: "Food & dining", body: "Our restaurants and bars feed guests in the hotels and in the city." },
];

export const destinations = [
  { name: "Kolkata", region: "West Bengal", role: "Head office · Business Centre · Bistro Y · HakkaLand · Sin City", status: "Operating" },
  { name: "Puri", region: "Odisha", role: "NRS Royal Palace · Shradha", status: "Operating" },
  { name: "New Digha", region: "West Bengal", role: "NRS Hillton Hotel", status: "Temporarily closed" },
  { name: "Darjeeling", region: "West Bengal", role: "NRS Norling Retreat", status: "Temporarily closed" },
  { name: "Gangtok", region: "Sikkim", role: "NRS Kingston Hotel", status: "Temporarily closed" },
  { name: "Noida", region: "Uttar Pradesh", role: "NRS Royal Grand", status: "Temporarily closed" },
  { name: "Tarapith", region: "Birbhum, West Bengal", role: "NRS Royal Heritage · 60-room Rajasthani-style heritage hotel", status: "Under construction" },
  { name: "New Town", region: "Kolkata, West Bengal", role: "NRS Pavilion · business-class hotel", status: "In planning" },
];

export const structures = [
  {
    title: "Equity participation",
    body: "Take a share in a project and benefit from its long-term value and income.",
  },
  {
    title: "Fixed return",
    body: "A defined return over an agreed period, documented in a formal agreement.",
  },
  {
    title: "Strategic partnership",
    body: "Bring capital, land or expertise and build a venture alongside the group.",
  },
];

export const careers = {
  intro:
    "Quality services demand quality people. We look for people who take pride in service, in hotels, kitchens, construction sites and our corporate office.",
  areas: [
    { title: "Hotel operations", body: "Front office, housekeeping, guest relations and hotel management." },
    { title: "Food & beverage", body: "Chefs, bartenders, service staff and restaurant management." },
    { title: "Construction & projects", body: "Site engineers, project managers and supervisors." },
    { title: "Corporate", body: "Finance, administration, sales, marketing and HR." },
  ],
  why: [
    { title: "Grow with the group", body: "New hotels and projects mean new roles and promotions." },
    { title: "Move across businesses", body: "Experience in hospitality, food, construction and real estate." },
    { title: "A founder-led culture", body: "Close to the leadership, with real ownership of your work." },
  ],
};

// Form option lists, shared by the form UI and server-side validation.
export const options = {
  investorType: ["Individual", "Company"],
  amountRange: [
    "Under ₹10 lakh",
    "₹10 – 50 lakh",
    "₹50 lakh – 1 crore",
    "₹1 – 5 crore",
    "Above ₹5 crore",
  ],
  preferredProject: ["NRS Royal Heritage, Tarapith", "NRS Pavilion, New Town", "Any project"],
  sector: ["Hospitality", "Food & Dining", "Real Estate", "Manufacturing", "Leisure", "Other"],
  structure: ["Equity %", "Fixed return / interest", "Partnership", "Open to discuss"],
  timeline: ["Immediately", "Within 3 months", "3 – 6 months", "6 – 12 months", "Just exploring"],
  stage: ["Idea", "Prototype", "Running business"],
  feedbackType: ["Suggestion", "Complaint", "Compliment", "Other"],
  feedbackAbout: [
    "NRS Group (general)",
    "NRS Royal Palace, Puri",
    "Shradha, Puri",
    "Bistro Y, Sector V",
    "Bistro Y, Puri",
    "HakkaLand, Madhyamgram",
    "NRS Hillton, New Digha",
    "NRS Norling Retreat, Darjeeling",
    "NRS Kingston, Gangtok",
    "NRS Royal Grand, Noida",
    "Sin City",
    "This website",
  ],
  jobArea: ["Hotel operations", "Food & beverage", "Construction & projects", "Corporate", "Other"],
  experience: ["Fresher", "1 – 3 years", "3 – 5 years", "5 – 10 years", "10+ years"],
  partnerBusinessType: ["Distributor", "Wholesaler", "Retailer", "Local business partner", "Other"],
} as const;
