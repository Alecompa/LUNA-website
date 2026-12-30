import { Sup } from "@/app/components/sup";
import Link from "next/link";
import { PageHead, Fig } from "../components/ui";
import { asset } from "@/lib/site";
import { FIGURES, OPEN_QUESTIONS, PHOTOS, TIMELINE } from "@/lib/content";
import StageMap from "../components/viz/stage-map";
export const metadata = { title: "About" };
export default function About() {
  return (
    <>
      <PageHead
        crumbs={[["About"]]}
        title="About LUNA"
        lead="Since 1991, the LUNA collaboration has directly measured the cross sections of nuclear reactions involved in stellar and Big Bang nucleosynthesis, at astrophysically relevant energies, in the underground Gran Sasso National Laboratory."
      />

      <div className="shell page-end">
        <img className="wide-photo" src={asset(PHOTOS.luna400)} alt="The LUNA 400 kV accelerator" width="2400" height="1460" />

        <section className="section feature feature-gamow" id="gamow" aria-labelledby="h-gamow">
          <Fig figure={FIGURES.gamowCurves} />
          <div>
            <h2 id="h-gamow">Why are direct measurements challenging</h2>
            <p>
              In the centre of the Sun, protons carry about 1.3 keV, far below
              the Coulomb barrier of 500 keV. Nuclear reactions occur through
              quantum tunnelling, predominantly within a narrow energy range
              called the Gamow window. At these energies, cross sections can
              be as small as picobarns or femtobarns, making direct measurements
              extremely challenging. Detecting such rare events requires an
              exceptionally low-background environment.
            </p>
          </div>
        </section>

        <section className="section feature" id="underground" aria-labelledby="h-under">
          <div>
            <h2 id="h-under">Why underground</h2>
            <p>
              Cosmic-ray background can obscure the weak signals from nuclear
              reactions. Beneath the Gran Sasso mountain, the cosmic-ray muon
              flux is reduced by six orders of magnitude. Additional shielding
              with about 25 cm of lead removes more than 99.9% of the remaining
              environmental radioactivity, creating the low-background conditions
              needed for LUNA’s direct measurements.
            </p>
            <dl className="facts-inline">
              <div><dt>10<sup>−6</sup></dt><dd>muon flux, relative to the surface</dd></div>
              <div><dt>~10<sup>−3</sup></dt><dd>thermal neutron flux</dd></div>
              <div><dt>&gt; 10<sup>3</sup></dt><dd>lower γ background with lead shielding</dd></div>
            </dl>
          </div>
          <Fig figure={FIGURES.hpgeBackground} />
        </section>

        <section className="section feature feature-depth" aria-label="Cosmic-ray flux and depth">
          <Fig figure={FIGURES.depth} />
          <div>
            <p>
              The deeper the laboratory, the greater the reduction in cosmic-ray
              muon flux. Beneath 1.4 km of rock, the Gran Sasso National Laboratory
              is among the deepest sites shown, providing the low-background
              conditions that allow LUNA to directly detect signals from nuclear
              reactions.
            </p>
          </div>
        </section>

        <section className="section" id="networks" aria-labelledby="h-networks">
          <div className="section-head">
            <div>
              <h2 className="h2" id="h-networks">Reaction networks</h2>
              <p>
                Big Bang nucleosynthesis and the burning stages of stars, in
                order of ignition. Select a stage to see its reaction network
                and the reactions measured by LUNA.
              </p>
            </div>
            <Link className="text-link" href="/experiments/">All experiments</Link>
          </div>
          <StageMap />
        </section>

        <section className="section" id="history" aria-labelledby="h-history">
          <div className="section-head"><h2 className="h2" id="h-history">History</h2></div>
          <ol className="timeline">
            {TIMELINE.map((t) => (
              <li key={t.year}><strong>{t.year}</strong><span><Sup text={t.text} /></span></li>
            ))}
          </ol>
        </section>

        <section className="section" id="next" aria-labelledby="h-next">
          <div className="section-head"><h2 className="h2" id="h-next">Open questions</h2></div>
          <div className="questions">
            {OPEN_QUESTIONS.map((q) => (
              <div key={q.title} className="question">
                <h3>{q.title}</h3>
                <p><Sup text={q.text} /></p>
                <span className="r"><Sup text={q.reactions} /></span>
              </div>
            ))}
          </div>
          <div className="actions">
            <Link className="btn btn-primary" href="/facilities/">Facilities</Link>
            <Link className="btn btn-secondary" href="/collaboration/">Collaboration</Link>
          </div>
        </section>
      </div>
    </>
  );
}
