import { Sup } from "@/app/components/sup";
import { ArrowUpRight } from "lucide-react";
import { PageHead, Fig } from "../components/ui";
import { asset } from "@/lib/site";
import { FACILITIES, FIGURES } from "@/lib/content";
export const metadata = { title: "Facilities" };
export default function Facilities() {
  return (
    <>
      <PageHead
        crumbs={[["Facilities"]]}
        title="Facilities"
        lead="Two accelerators in operation in the underground halls of the Gran Sasso National Laboratory, and the 50 kV accelerator of the first LUNA experiments."
      />
      <div className="shell page-end">
        {FACILITIES.map((f) => (
          <section key={f.id} id={f.id} className="facility" aria-labelledby={`h-${f.id}`}>
            <div className="facility-figs">
              <div className="facility-media"><img src={asset(f.image)} alt={f.name} loading="lazy" /></div>
            </div>
            <div>
              <h2 className="h2" id={`h-${f.id}`}>{f.name}</h2>
              <p className="years">{f.years}</p>
              <p><Sup text={f.lead} /></p>
              <dl className="spec">
                {f.specs.map(([k, v]) => (
                  <div key={k}><dt><Sup text={k} /></dt><dd><Sup text={v} /></dd></div>
                ))}
              </dl>
              {f.paper && (
                <a className="text-link" href={f.paper.href}>
                  <Sup text={f.paper.label} /> <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
            </div>
          </section>
        ))}

        <section className="section" aria-labelledby="h-setups">
          <div className="section-head">
            <div>
              <h2 className="h2" id="h-setups">Targets and detectors</h2>
              <p>
                Detectors, targets and beamlines used in recent LUNA experiments.
              </p>
            </div>
          </div>
          <div className="figure-carousel" role="group" aria-label="Setup images" tabIndex={0}>
            {[
              FIGURES.bgo, FIGURES.particles, FIGURES.n14bellotti,
              FIGURES.c12c12, FIGURES.nealpha, FIGURES.beamlines,
            ].map((figure) => <Fig key={figure.src} figure={figure} />)}
          </div>
        </section>
      </div>
    </>
  );
}
