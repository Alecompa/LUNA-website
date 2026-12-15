import { PageHead } from "../components/ui";
import RateExplorer from "../components/rate-explorer";
import { experimentForReaction, legacy } from "@/lib/site";
export const metadata = { title: "Reaction rates" };
export default function ReactionRates() {
  return (
    <>
      <PageHead crumbs={[["Reaction rates"]]} title="Reaction rates" lead="Thermonuclear reaction rates from LUNA measurements, with their 1–3σ limits as published, ready to use in stellar and nucleosynthesis models." />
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
