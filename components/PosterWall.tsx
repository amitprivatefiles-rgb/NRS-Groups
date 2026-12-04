import { SectionHead } from "./Blocks";

const FB = "https://www.facebook.com/NRSConstructionKol/";
const COUNT = 20; // public/images/construction/facebook/01.jpg … 20.jpg

// NRS Pride / NRS Construction posts from the NRS Construction Facebook page (no festival posts).
export default function PosterWall({ title = "NRS Pride on Facebook", from = 1, to = COUNT }: { title?: string; from?: number; to?: number }) {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head-row">
          <SectionHead eyebrow="From our Facebook page" title={title} intro="NRS Pride and NRS Construction updates from our Facebook page. NRS Pride is now sold out." />
          <a href={FB} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
            Follow NRS Construction
          </a>
        </div>
        <ul className="poster-wall">
          {Array.from({ length: to - from + 1 }, (_, i) => String(from + i).padStart(2, "0")).map((n) => (
            <li key={n}>
              <a href={FB} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/construction/facebook/${n}.jpg`} alt="NRS Pride, New Town: post from the NRS Construction Facebook page" loading="lazy" width={206} height={206} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
