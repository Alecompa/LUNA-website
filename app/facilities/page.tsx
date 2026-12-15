import { ArrowUpRight } from "lucide-react";
import { PageHead, Fig } from "../components/ui";
import LegacyContent from "../components/legacy-content";
import { asset, legacy } from "@/lib/site";
import { FACILITIES, FIGURES } from "@/lib/content";
export const metadata = { title: "Facilities" };
export default function Facilities() {
  return (
    <>
      <PageHead
        crumbs={[["Facilities"]]}
        title="Facilities"
        lead="Two accelerators in operation in the LNGS underground halls, and the pilot machine that started it all."
      />
      <div className="shell page-end">
        {FACILITIES.map((f) => (
          <section key={f.id} id={f.id} className="facility" aria-labelledby={`h-${f.id}`}>
            <div className="facility-figs">
              <div className="facility-media"><img src={asset(f.image)} alt={f.name} loading="lazy" /></div>
              {f.figure && <Fig figure={FIGURES[f.figure]} />}
            </div>
            <div>
              <span className="years">{f.years}</span>
              <h2 className="h2" id={`h-${f.id}`}>{f.name}</h2>
              <p>{f.lead}</p>
              <dl className="spec">
                {f.specs.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              {f.paper && (
                <a className="text-link" href={f.paper.href}>
                  {f.paper.label} <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
              {f.id === "bellotti" && (
                <details className="more">
                  <summary>Original facility proposal</summary>
                  <div>
                    <p className="notice">Written before installation; the facility was inaugurated in October 2023.</p>
                    <LegacyContent html={legacy.pages.future.html} level={3} />
                  </div>
                </details>
              )}
            </div>
          </section>
        ))}

        <section className="section" aria-labelledby="h-setups">
          <div className="section-head">
            <div>
              <h2 className="h2" id="h-setups">Targets and detectors</h2>
              <p>
                The ¹²C/¹³C campaign combined LUNA data with measurements at the
                shallow-underground Felsenkeller laboratory in Dresden.
              </p>
            </div>
          </div>
          <div className="grid-3">
            <Fig figure={FIGURES.bgo} />
            <Fig figure={FIGURES.particles} />
            <Fig figure={FIGURES.n14bellotti} />
            <Fig figure={FIGURES.c12c12} />
            <Fig figure={FIGURES.nealpha} />
            <Fig figure={FIGURES.beamlines} />
          </div>
        </section>
      </div>
    </>
  );
}
