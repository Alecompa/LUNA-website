import Link from "next/link";
import { PageHead } from "../components/ui";
import NetworkCards from "../components/network-cards";
import { asset } from "@/lib/site";
import { PHOTOS } from "@/lib/content";
import { institutions, spokesperson } from "@/lib/people";
export const metadata = { title: "Collaboration" };

export default function Collaboration() {
  const members = institutions.reduce((n, i) => n + i.members.length, 0);
  const countries = [...new Set(institutions.map((i) => i.country))];
  return (
    <>
      <PageHead
        crumbs={[["Collaboration"]]}
        title="The LUNA Collaboration"
        lead={`${members} researchers from ${institutions.length} institutions in ${countries.length} countries. Spokesperson: ${spokesperson.name}, INFN Roma.`}
      />
      <div className="shell page-end">
        <img className="wide-photo" src={asset(PHOTOS.collab)} alt="Members of the LUNA collaboration at the Gran Sasso National Laboratory" width="1799" height="966" />

        <section className="section" id="institutions" aria-labelledby="h-inst">
          <div className="section-head"><h2 className="h2" id="h-inst">Institutions</h2></div>
          <div className="inst-grid">
            {institutions.map((i) => (
              <div key={i.name} className="inst">
                {i.logos.length > 0 && (
                  <div className="inst-logos">
                    {i.logos.map((l) => <img key={l} src={asset(l)} alt="" loading="lazy" />)}
                  </div>
                )}
                <span className="where">{i.city}, {i.country}</span>
                <h3>{i.name}</h3>
                <p>{i.members.join(", ")}</p>
              </div>
            ))}
          </div>
          <p className="stage-note">* Gran Sasso Science Institute (GSSI), L’Aquila.</p>
        </section>

        <section className="section" id="networks" aria-labelledby="h-net">
          <div className="section-head">
            <div>
              <h2 className="h2" id="h-net">Research networks</h2>
              <p>Nuclear astrophysics networks in Italy, Europe and worldwide in which LUNA takes part.</p>
            </div>
          </div>
          <NetworkCards />
        </section>

        <section className="section" aria-labelledby="h-join">
          <div className="join">
            <div>
              <h2 className="h2" id="h-join">Positions and theses</h2>
              <p>Thesis projects, PhD studentships and postdoctoral fellowships through the member institutions.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-primary" href="/work-with-us/">Theses and fellowships</Link>
              <Link className="btn btn-secondary" href="/contact/">Contact</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
