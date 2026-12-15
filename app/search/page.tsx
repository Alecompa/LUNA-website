import { PageHead } from "../components/ui";
import SiteSearch from "../components/site-search";

export const metadata = { title: "Search" };

export default function Search() {
  return (
    <div data-pagefind-ignore="all">
      <PageHead crumbs={[["Search"]]} title="Search" lead="Experiments, publications, reaction rates, news and pages of the archive." />
      <div className="shell page-end">
        <SiteSearch />
      </div>
    </div>
  );
}
