// TESMY: the consumer brand of NRS Manufacturing and Packaging Private Limited.
// From the client's "TESMY 22 Snacks Website Content" (snacks only; no water products or videos).
// Every product is "Coming soon": no Buy Now, stock or launch date.
export type TesmyProduct = { name: string; collection: string; headline: string; description: string; image: string };

export const tesmy = {
  name: "TESMY",
  tagline: "Taste the happiness",
  company: "NRS Manufacturing and Packaging Private Limited",
  hero: "Everyday happiness, coming your way.",
  intro:
    "Introducing TESMY, the upcoming consumer brand of NRS Manufacturing and Packaging Private Limited. From crispy chips and playful crunchy bites to traditional Indian namkeen and roasted makhana, our planned collection brings together familiar favourites and exciting flavours for everyday snack moments.",
  about:
    "At TESMY, our vision is to bring enjoyable, affordable snacking closer to families across India. Inspired by everyday Indian tastes, our upcoming range is being developed for children, young adults and families. From tea breaks to travel and time together, we want every little moment to be a reason to smile.",
  collectionIntro:
    "22 exciting snack varieties. One joyful brand. Discover our upcoming range of chips, crunchy snacks, traditional namkeen, tea-time favourites and three flavours of makhana.",
  availability: "Tier 2 & Tier 3 cities, villages and semi-urban townships",
  distribution:
    "We welcome expressions of interest from distributors, wholesalers, retailers and local business partners in Tier 2 and Tier 3 cities, villages and semi-urban townships. Let us bring everyday happiness closer to our communities.",
  collections: [
  {
    "title": "Crunchy favourites",
    "subtitle": "Chips, Puffs, Rings & Popcorn"
  },
  {
    "title": "Traditional Indian snacks",
    "subtitle": "Namkeen, Dal, Peanuts & Mathri"
  },
  {
    "title": "Tea-time & roasted range",
    "subtitle": "Namak Para, Roasted Chana, Makhana & Poha"
  }
] as { title: string; subtitle: string }[],
  products: [
  {
    "name": "Classic Salted Chips",
    "collection": "Crunchy favourites",
    "headline": "Simply salty. Simply satisfying.",
    "description": "Classic potato chips with a light salted flavour for everyday snack breaks.",
    "image": "/images/tesmy/products/01_classic_salted_chips.jpg"
  },
  {
    "name": "Masala Chips",
    "collection": "Crunchy favourites",
    "headline": "Turn up the taste.",
    "description": "Potato chips inspired by bold Indian masala flavours.",
    "image": "/images/tesmy/products/02_masala_chips.jpg"
  },
  {
    "name": "Tangy Tomato Chips",
    "collection": "Crunchy favourites",
    "headline": "A tangy twist to your break.",
    "description": "A crisp potato snack concept with a tangy tomato flavour.",
    "image": "/images/tesmy/products/03_tangy_tomato_chips.jpg"
  },
  {
    "name": "Cheese Balls",
    "collection": "Crunchy favourites",
    "headline": "Little bites of cheesy delight.",
    "description": "Round, crunchy cheese-flavoured snack bites for fun breaks and sharing.",
    "image": "/images/tesmy/products/04_cheese_balls.jpg"
  },
  {
    "name": "Masala Corn Curls",
    "collection": "Crunchy favourites",
    "headline": "Curly crunch. Masala punch.",
    "description": "Curled corn snacks with savoury masala seasoning and a playful crunch.",
    "image": "/images/tesmy/products/05_masala_corn_curls.jpg"
  },
  {
    "name": "Tomato Rings",
    "collection": "Crunchy favourites",
    "headline": "Ring in the fun.",
    "description": "Ring-shaped snacks with a tangy tomato-inspired flavour.",
    "image": "/images/tesmy/products/06_tomato_rings.jpg"
  },
  {
    "name": "Crispy Wheels",
    "collection": "Crunchy favourites",
    "headline": "A wheel of crunchy fun.",
    "description": "Wheel-shaped savoury snacks with a crunchy bite and playful shape.",
    "image": "/images/tesmy/products/07_crispy_wheels.jpg"
  },
  {
    "name": "Masala Popcorn",
    "collection": "Crunchy favourites",
    "headline": "Pop into happiness.",
    "description": "Popcorn with a savoury masala twist for movie nights and tea breaks.",
    "image": "/images/tesmy/products/08_masala_popcorn.jpg"
  },
  {
    "name": "Aloo Bhujia",
    "collection": "Traditional Indian snacks",
    "headline": "Your everyday desi crunch.",
    "description": "Fine potato-based savoury bhujia inspired by familiar Indian flavours.",
    "image": "/images/tesmy/products/09_aloo_bhujia.jpg"
  },
  {
    "name": "Bikaneri Bhujia",
    "collection": "Traditional Indian snacks",
    "headline": "Tradition in every crunch.",
    "description": "Bikaneri-style fine bhujia concept for tea time and family sharing.",
    "image": "/images/tesmy/products/10_bikaneri_bhujia.jpg"
  },
  {
    "name": "Navratan Mixture",
    "collection": "Traditional Indian snacks",
    "headline": "Many bites. One big smile.",
    "description": "A colourful mixed namkeen concept with varied crunchy savoury bites.",
    "image": "/images/tesmy/products/11_navratan_mixture.jpg"
  },
  {
    "name": "Bengali Jhal Chanachur",
    "collection": "Traditional Indian snacks",
    "headline": "A taste of Bengal, a punch of spice.",
    "description": "Spicy Bengali-style chanachur inspired by regional tea-time favourites.",
    "image": "/images/tesmy/products/12_bengali_jhal_chanachur.jpg"
  },
  {
    "name": "Moong Dal",
    "collection": "Traditional Indian snacks",
    "headline": "Small bites, big crunch.",
    "description": "A crisp savoury moong dal snack for everyday munching.",
    "image": "/images/tesmy/products/13_moong_dal.jpg"
  },
  {
    "name": "Masala Chana Dal",
    "collection": "Traditional Indian snacks",
    "headline": "A little spice, a lot of crunch.",
    "description": "Crunchy chana dal with a bold Indian masala flavour.",
    "image": "/images/tesmy/products/14_masala_chana_dal.jpg"
  },
  {
    "name": "Masala Peanuts",
    "collection": "Traditional Indian snacks",
    "headline": "Spice up your tea break.",
    "description": "Masala-coated peanuts for tea breaks, gatherings and sharing.",
    "image": "/images/tesmy/products/15_masala_peanuts.jpg"
  },
  {
    "name": "Mini Mathri",
    "collection": "Traditional Indian snacks",
    "headline": "Tiny mathris. Timeless taste.",
    "description": "Bite-sized traditional savoury mathri designed to pair with tea.",
    "image": "/images/tesmy/products/16_mini_mathri.jpg"
  },
  {
    "name": "Namak Para",
    "collection": "Tea-time & roasted range",
    "headline": "A classic tea-time favourite.",
    "description": "Traditional crisp salted namak para for family snack breaks.",
    "image": "/images/tesmy/products/17_namak_para.jpg"
  },
  {
    "name": "Roasted Chana",
    "collection": "Tea-time & roasted range",
    "headline": "Roasted crunch, everyday joy.",
    "description": "A roasted chickpea snack with a familiar savoury taste.",
    "image": "/images/tesmy/products/18_roasted_chana.jpg"
  },
  {
    "name": "Classic Salted Makhana",
    "collection": "Tea-time & roasted range",
    "headline": "Simple seasoning. Satisfying crunch.",
    "description": "A roasted fox nut snack with a classic salted flavour, planned for everyday munching.",
    "image": "/images/tesmy/products/19_classic_salted_makhana.jpg"
  },
  {
    "name": "Chatpata Masala Makhana",
    "collection": "Tea-time & roasted range",
    "headline": "A chatpata twist in every bite.",
    "description": "A roasted fox nut snack inspired by tangy, savoury Indian masala flavours.",
    "image": "/images/tesmy/products/20_chatpata_masala_makhana.jpg"
  },
  {
    "name": "Peri Peri Makhana",
    "collection": "Tea-time & roasted range",
    "headline": "Bring on the spicy crunch.",
    "description": "A roasted fox nut snack with a lively peri peri-inspired seasoning for spice lovers.",
    "image": "/images/tesmy/products/21_peri_peri_makhana.jpg"
  },
  {
    "name": "Roasted Poha Mixture",
    "collection": "Tea-time & roasted range",
    "headline": "A familiar crunch, a fresh moment.",
    "description": "A roasted flattened-rice mixture with complementary savoury ingredients.",
    "image": "/images/tesmy/products/22_roasted_poha_mixture.jpg"
  }
] as TesmyProduct[],
};
