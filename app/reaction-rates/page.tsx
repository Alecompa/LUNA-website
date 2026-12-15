import { PageHead } from "../components/ui";
import RateExplorer from "../components/rate-explorer";
import { experimentForReaction, legacy } from "@/lib/site";
export const metadata = { title: "Reaction rates" };
export default function ReactionRates() {
  return (
    <>
      <PageHead crumbs={[["Reaction rates"]]} title="Reaction rates" lead="Thermonuclear reaction rates derived from LUNA measurements, tabulated with their 1σ, 2σ and 3σ limits as published." />
      <RateExplorer
        rates={legacy.rates}
        unavailable={legacy.unavailableRates.map((label) => {
          const e = experimentForReaction(label);
          return { label, href: e ? `/experiments/${e.id}/` : undefined };
        })}
      />
    </>
  );
}
