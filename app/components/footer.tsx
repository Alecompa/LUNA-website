import Link from "next/link";
import { asset } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <img src={asset("/logo_v5h_dark.png")} alt="LUNA" width="80" height="38" />
          <p>
            Laboratory for Underground Nuclear Astrophysics
            <br />
            INFN Gran Sasso National Laboratory
            <br />
            Assergi (L’Aquila), Italy
          </p>
        </div>
        <nav aria-labelledby="f-research">
          <h2 id="f-research">Research</h2>
          <Link href="/experiments/">Experiments</Link>
          <Link href="/facilities/">Facilities</Link>
          <Link href="/publications/">Publications</Link>
          <Link href="/reaction-rates/">Reaction rates</Link>
          <Link href="/theses/">Theses</Link>
        </nav>
        <nav aria-labelledby="f-collab">
          <h2 id="f-collab">Collaboration</h2>
          <Link href="/collaboration/">People and institutions</Link>
          <Link href="/work-with-us/">Work with us</Link>
          <Link href="/news/">News</Link>
          <Link href="/about/">About LUNA</Link>
        </nav>
        <nav aria-labelledby="f-contact">
          <h2 id="f-contact">Contact</h2>
          <Link href="/contact/">Get in touch</Link>
          <a href="https://www.lngs.infn.it/">Gran Sasso National Laboratory</a>
          <a href="https://www.infn.it/">INFN</a>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} The LUNA Collaboration</span>
        <span>INFN Gran Sasso National Laboratory</span>
      </div>
    </footer>
  );
}
