import { PageHead } from "../components/ui";
import RateExplorer from "../components/rate-explorer";
import { experimentForReaction, legacy } from "@/lib/site";
export const metadata = { title: "Reaction rates" };
export default function ReactionRates() {
  return (
    <>
      <PageHead crumbs={[["Reaction rates"]]} title="Reaction rates" lead="Tabulated thermonuclear rates with 1–3σ bands, as published. Plot a rate, read it at a tabulated temperature, and download it as CSV or in its original form." />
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
