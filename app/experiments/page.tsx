import { PageHead } from "../components/ui";
import ExperimentBrowser from "../components/experiment-browser";
import { experiments } from "@/lib/site";
export const metadata = { title: "Experiments" };
export default function Experiments() {
  return (
    <>
      <PageHead
        crumbs={[["Experiments"]]}
        title="Experiments"
        lead={`${experiments.length} experiments at the LUNA 50 kV, LUNA 400 kV and Bellotti Ion Beam Facility accelerators.`}
      />
      <section className="shell page-end" aria-label="All experiments">
        <ExperimentBrowser items={experiments} />
      </section>
    </>
  );
}
