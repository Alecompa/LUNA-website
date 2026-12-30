import Link from "next/link";
import { asset, experiments, legacy } from "@/lib/site";
import { allNews } from "@/lib/news";
import { FIGURES, PHOTOS } from "@/lib/content";
import { publications } from "@/lib/publications";
import { formatDate } from "@/lib/format";
import { institutions } from "@/lib/people";
import { Fig, Rx } from "./components/ui";
import ExperimentCard from "./components/experiment-card";
import HeroPhoto from "./components/hero-photo";

const homeExperimentCovers: Record<string, string> = {
  "22ne-ag": "/media/photos/22ne-ag-home-cover.webp",
  "27al-pg": "/media/photos/27al-pg-silicon-array.webp",
};

const countries = (list: string[]) =>
  list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0];

export default async function Home() {
  const ongoing = experiments.filter((e) => e.status === "ongoing");
  const latest = publications.slice(0, 3);
  const firstYear = publications.at(-1)?.year;
  const news = (await allNews()).slice(0, 3);
  const nations = [...new Set(institutions.map((i) => i.country))];
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <HeroPhoto />
        <div className="hero-label">
          <h1 id="hero-title">The nuclear reactions of&nbsp;stars, measured underground</h1>
          <p>
            The LUNA collaboration measures the cross sections of stellar and
            Big Bang nuclear reactions at astrophysical energies, deep
            underground at the Gran Sasso National Laboratory.
          </p>
          <div className="actions">
            <Link className="btn btn-light" href="#ongoing">Ongoing experiments</Link>
            <Link className="btn btn-primary" href="/about/">About LUNA</Link>
          </div>
        </div>
      </section>

      <div className="shell">
        <nav className="quick" aria-label="Results and data">
          <Link href="/publications/">
            <h2>Publications</h2>
            <p>{publications.length} journal papers and proceedings since {firstYear}.</p>
            <span>Browse publications</span>
          </Link>
          <Link href="/reaction-rates/">
            <h2>Reaction rates</h2>
            <p>{legacy.rates.length} reaction rate tables with their uncertainties, in CSV format.</p>
            <span>Open the rate explorer</span>
          </Link>
          <Link href="/experiments/">
            <h2>Experiments</h2>
            <p>Ongoing and completed experiments, from Big Bang nucleosynthesis to carbon burning.</p>
            <span>See all experiments</span>
          </Link>
        </nav>

        <section className="section" id="ongoing" aria-labelledby="h-ongoing">
          <div className="section-head">
            <h2 className="h2" id="h-ongoing">Ongoing experiments</h2>
            <Link className="text-link" href="/experiments/">All experiments</Link>
          </div>
          <div className="exp-cards">
            {ongoing.map((e) => (
              <ExperimentCard
                key={e.id}
                squareCover
                e={homeExperimentCovers[e.id] ? { ...e, image: homeExperimentCovers[e.id] } : e}
              />
            ))}
          </div>
        </section>

        <div className="section split">
          <section aria-labelledby="h-latest">
            <div className="section-head">
              <h2 className="h2" id="h-latest">Latest publications</h2>
              <Link className="text-link" href="/publications/">All publications</Link>
            </div>
            <ol className="list">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/publications/${p.slug}/`}>
                    <Rx as="h3" html={p.titleHtml} />
                    <p>{p.journal}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
          <section className="panel" aria-labelledby="h-rates">
            <h2 id="h-rates">Reaction rates</h2>
            <p>Rate tables derived from LUNA measurements, with 1σ, 2σ and 3σ limits and the reference to cite.</p>
            <ul className="rate-names">
              {legacy.rates.map((r) => (
                <li key={r.id}>
                  <Link href={`/reaction-rates/?rate=${r.id}`}><Rx html={r.label} /></Link>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn btn-primary" href="/reaction-rates/">Open the rate explorer</Link>
            </div>
          </section>
        </div>

        <section className="section" aria-labelledby="h-why">
          <div className="box">
            <div>
              <h2 id="h-why">Why underground</h2>
              <p>
                At stellar energies the expected reaction rate can be as low as
                one event per day. At underground Gran Sasso National Laboratory
                the cosmic-ray muon flux is reduced by about six orders of
                magnitude thanks to 1.4 km of rocks. This unique environment
                allows the LUNA collaboration to directly measure the cross
                sections at astrophysical energies.
              </p>
              <div className="actions">
                <Link className="text-link" href="/about/">How it works</Link>
              </div>
            </div>
            <Fig figure={{
              ...FIGURES.depth,
              caption: "Cosmic-ray flux versus depth. Different underground laboratories are underlined and the Gran Sasso National Laboratory is among the deepest sites in the world.",
            }} />
          </div>
        </section>

        <section className="section" aria-labelledby="h-news">
          <div className="section-head">
            <h2 className="h2" id="h-news">News</h2>
            <Link className="text-link" href="/news/">All news</Link>
          </div>
          <ul className="news-cards">
            {news.map((n) => (
              <li key={n.id}>
                <Link href={`/news/${n.id}/`}>
                  <time dateTime={n.date}>{formatDate(n.date)}</time>
                  <h3 dangerouslySetInnerHTML={{ __html: n.title }} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section page-end" aria-labelledby="h-collab">
          <div className="collab">
            <img src={asset(PHOTOS.collab)} alt="Members of the LUNA collaboration at the Gran Sasso National Laboratory" width="1799" height="966" loading="lazy" />
            <div>
              <h2 id="h-collab">The collaboration</h2>
              <p>
                LUNA is run by {institutions.length} institutions in {countries(nations)}.
                Students and postdocs join through the member institutions.
              </p>
              <div className="actions">
                <Link className="btn btn-primary" href="/work-with-us/">Work with us</Link>
                <Link className="btn btn-secondary" href="/collaboration/">People and institutions</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
