# Photo slots

Every image on the site is a **slot**. If a JPG exists at the path below, it is shown. If not, a gold line illustration fills the space.
Add photos here (landscape, at least 2000 px wide, compressed under about 500 KB) and rebuild.

**Filled so far:** real photos from NRS's own sites (`nrs-royal-palace` and `hakkaland` repositories, hakkaland.vercel.app, bistrobars.com): Royal Palace exterior, rooms, dining, events, pool and team; the founder's portrait; HakkaLand food, interiors and storefront (`cover.jpg`); Bistro Y Sector V experience and gallery photos; brand logos (HakkaLand logo recoloured to the red of its sign).
**From Google Maps listings (owner or visitor uploads, not NRS originals; check rights or replace before launch):** `home/slides/shaila-tower.jpg`; `brands/nrs-hillton/` hero + cover; `brands/nrs-norling-retreat/` hero + cover (portrait shot with the sign, centred on a blurred fill); `brands/nrs-kingston/` hero + cover ("Kingston By Yagi" listing, confirmed by the client as NRS Kingston); `brands/hakkaland/hero.jpg`; `brands/bistro-y/` hero + cover (now from the District listing of Bistro Y, Sector V).
**Kolkata backdrops (`kolkata/1–6.jpg`, faint black-and-white behind white/cream sections):** 1 Howrah Bridge (day, with the heritage river cruise), 2 Victoria Memorial, 3 tram on a Kolkata street, 4 Howrah Bridge lit at night, 5 Kumartuli idol: visitor photos from Google Maps listings (check rights or replace). 6 "Chowringhee and Tram Terminus, Calcutta" (c. 1900, public domain, KITLV via Wikimedia Commons).
`brands/nrs-royal-grand/` hero + cover: Google Maps listing "NRS ROYAL GRAND", Noida.
**Sin City (`brands/sin-city/`, `verticals/leisure*.jpg`):** a designed neon "Sin City · Let the Sin begin" sign over blurred club lights (no third-party photo). Replace with real Sin City photos when the club opens.
**Tarapith:** `projects/tarapith/hero.jpg`, `cover.jpg` and `gallery/1–5.jpg` are the client's design renders (gate exterior, reception, deluxe room, premium room, pool, restaurant), with baked-in labels trimmed off.
**Still illustrated:** the the construction, real estate, leisure and business-services verticals. Add real site photos or renders when available.

Source material: the shared Google Drive folder **NRS ROYAL** (`PHOTOS`, `VIDEO`, `VIDEO 02`) and the **Drone** folder.

## Brands
| Path | What to use |
|---|---|
| `brands/hero.jpg` | Brands page banner: best Royal Palace exterior |
| `brands/nrs-royal-palace/hero.jpg` | Royal Palace page banner: facade at golden hour / drone shot |
| `brands/nrs-royal-palace/cover.jpg` | Royal Palace card + overview photo |
| `brands/nrs-royal-palace/dining-1.jpg` … `-3.jpg` | Shradha, Bistro Y, The Terrace |
| `brands/nrs-royal-palace/events-meetings-1.jpg` … `-3.jpg` | Aamantran Hall, Darbar Hall, The Lawn |
| `brands/nrs-royal-palace/gallery/1.jpg` … `5.jpg` | Facade, sea-facing room, Terrace, Lawn, pool |
| `brands/bistro-y/hero.jpg`, `cover.jpg` | Bistro Y interior |
| `brands/bistro-y/the-experience-1.jpg` … `-3.jpg` | Bar, kitchen/food, stage |
| `brands/bistro-y/gallery/1.jpg` … `4.jpg` | Room, bar, plates, live music |
| `brands/hakkaland/hero.jpg`, `cover.jpg` | HakkaLand dining room |
| `brands/hakkaland/on-the-menu-1.jpg` … `-3.jpg` | Chinese & Thai, tandoor, sizzlers |
| `brands/hakkaland/gallery/1.jpg` … `4.jpg` | Dining room, sizzlers, bar, dishes |

## Projects
| Path | What to use |
|---|---|
| `projects/hero.jpg` | Projects page banner |
| `projects/tarapith/hero.jpg`, `cover.jpg` | Tarapith render or drone shot of the site |
| `projects/tarapith/gallery/1.jpg` … `4.jpg` | Construction glimpse: site, structure, aerial, progress |

## Group pages
| Path | What to use |
|---|---|
| `home/hero.jpg` | Home banner (behind the investor form) |
| `home/slides/shaila-tower.jpg` | "Who we are" slideshow: first slide (Shaila Tower, the head office). `shaila-tower.jpg` is a crop of a visitor photo from the Google Maps listing "Shaila Towers" (contributor-owned, not NRS's own; replace it with an NRS photo before or soon after launch). Later slides reuse existing NRS photos (Royal Palace facade, lobby, pool; Bistro Y; HakkaLand; Team NRS). Order is set by `introSlides` in `lib/content.ts` |
| `about/hero.jpg`, `about/story-1.jpg`, `about/story-2.jpg` | About page |
| `founder.jpg` (landscape 3:2, shown uncropped) | Founder: R. P. Verma beside "Zindagi Mein Khush Raho" (home and Founder page) |
| `businesses/hero.jpg` | Businesses banner |
| `verticals/hospitality.jpg`, `food.jpg`, `construction.jpg` (Construction & Real Estate), `leisure.jpg`, `business.jpg`, `manufacturing.jpg` | One per vertical (plus optional `-2.jpg` variants) |
| `invest/hero.jpg`, `invest/creators.jpg` | Invest page |
| `careers/hero.jpg`, `careers/team-1.jpg`, `careers/team-2.jpg` | Careers page |
| `contact/hero.jpg` | Contact banner |

**NRS Construction (`construction/facebook/01–20.jpg`, `verticals/construction*.jpg`, `projects/nrs-pride/`):** NRS Pride / NRS Construction posts from facebook.com/NRSConstructionKol (no festival or occasion posts). Facebook serves these logged-out only at 206 px, so they are shown as small tiles and poster-grid banners, never enlarged. Logo: `brand/realtiven-logo.png`.
The left side of `verticals/construction.jpg` (and `projects/nrs-pride/hero.jpg`, `cover.jpg`) uses "Building construction at Tottenham Hale, Haringey 2" by Acabashi, CC BY-SA 4.0 (Wikimedia Commons), faded into the poster grid; credited in the footer.
