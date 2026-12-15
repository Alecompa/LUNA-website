import Link from "next/link";
import { asset, experiments, legacy, newsTitles } from "@/lib/site";
import { FIGURES, PHOTOS } from "@/lib/content";
import { publications } from "@/lib/publications";
import { formatDate } from "@/lib/format";
import { institutions } from "@/lib/people";
import { Fig, Rx } from "./components/ui";
import ExperimentCard from "./components/experiment-card";

const countries = (list: string[]) =>
  list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0];

export default function Home() {
  const ongoing = experiments.filter((e) => e.status === "ongoing");
  const latest = publications.slice(0, 3);
  const firstYear = publications.at(-1)?.year;
  const news = [...legacy.news].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  const nations = [...new Set(institutions.map((i) => i.country))];
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <h1 id="hero-title">The stars, measured from underground</h1>
          <p>
            LUNA measures the nuclear reactions that power stars and make the
            elements, at stellar energies, under 1.4&nbsp;km of rock at the INFN
            Gran Sasso National Laboratory.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="#ongoing">Ongoing experiments</Link>
            <Link className="btn btn-inverse" href="/about/">Why underground</Link>
          </div>
        </div>
        <div className="hero-media">
          <img src={asset(PHOTOS.hero)} alt="Inside the LUNA 400 kV accelerator hall" width="2400" height="1460" />
        </div>
      </section>

      <div className="shell">
        <nav className="quick" aria-label="Results and data">
          <Link href="/publications/">
            <h2>Publications</h2>
            <p>{publications.length} publications since {firstYear}, each with its own page and summary.</p>
            <span>Browse publications</span>
          </Link>
          <Link href="/reaction-rates/">
            <h2>Reaction rates</h2>
            <p>{legacy.rates.length} tabulated thermonuclear rates with uncertainty bands, as CSV.</p>
            <span>Open the rate explorer</span>
          </Link>
          <Link href="/experiments/">
            <h2>Experiments</h2>
            <p>The full programme, from Big Bang nucleosynthesis to carbon burning.</p>
            <span>See all experiments</span>
          </Link>
        </nav>

        <section className="section" id="ongoing" aria-labelledby="h-ongoing">
          <div className="section-head">
            <h2 className="h2" id="h-ongoing">Ongoing experiments</h2>
            <Link className="text-link" href="/experiments/">All experiments</Link>
          </div>
          <div className="exp-cards">
            {ongoing.map((e) => <ExperimentCard key={e.id} e={e} />)}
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
            <h2 id="h-rates">Reaction rates for stellar models</h2>
            <p>Tabulated LUNA rates with 1–3σ bands, ready to download with the paper to cite.</p>
            <ul className="rate-names">
              {legacy.rates.map((r) => (
                <li key={r.id}>
                  <Link href={`/reaction-rates/?rate=${r.id}`}>{r.label}</Link>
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
              <h2 id="h-why">A million times quieter</h2>
              <p>
                At stellar energies a reaction may happen once a day. Under the
                Gran Sasso massif the cosmic-ray muon flux drops by about six
                orders of magnitude, so LUNA can measure where reactions really
                happen in stars instead of extrapolating from higher energies.
              </p>
              <div className="actions">
                <Link className="text-link" href="/about/">How it works</Link>
              </div>
            </div>
            <Fig figure={FIGURES.depth} />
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
                  <h3>{newsTitles[n.id] ?? n.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section page-end" aria-labelledby="h-collab">
          <div className="collab">
            <img src={asset(PHOTOS.collab)} alt="Members of the LUNA collaboration at Gran Sasso" width="1799" height="966" loading="lazy" />
            <div>
              <h2 id="h-collab">{institutions.length} institutions, one laboratory</h2>
              <p>
                Groups in {countries(nations)} run LUNA together. Students and
                postdocs join through the member institutions.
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
