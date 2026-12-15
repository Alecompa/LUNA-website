import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHead } from "../components/ui";
import { spokesperson } from "@/lib/people";
export const metadata = { title: "Contact" };

const EMAIL = "alba.formicola@roma1.infn.it";

export default function Contact() {
  return (
    <>
      <PageHead crumbs={[["Contact"]]} title="Contact" />
      <div className="shell contact-grid page-end">
        <section className="contact-card" aria-labelledby="c-spokes">
          <h2 id="c-spokes">{spokesperson.name}, spokesperson</h2>
          <p>INFN Roma</p>
          <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </section>
        <section className="contact-card" id="papers" aria-labelledby="c-papers">
          <h2 id="c-papers">Copies of papers</h2>
          <p>If you cannot access a paper, write to us and we will send you a copy.</p>
          <a className="text-link" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Paper request")}`}>Request a paper</a>
        </section>
        <section className="contact-card" aria-labelledby="c-study">
          <h2 id="c-study">Theses and fellowships</h2>
          <p>Projects for bachelor, master and PhD students, and postdoctoral positions.</p>
          <Link className="text-link" href="/work-with-us/">Work with us</Link>
        </section>
        <section className="contact-card" aria-labelledby="c-lab">
          <h2 id="c-lab">Laboratori Nazionali del Gran Sasso</h2>
          <p>INFN, Assergi (L’Aquila), Italy</p>
          <a className="text-link" href="https://www.lngs.infn.it/">lngs.infn.it <ArrowUpRight size={16} aria-hidden /></a>
        </section>
      </div>
    </>
  );
}
