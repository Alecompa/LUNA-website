import Link from "next/link";
import type { Experiment } from "@/lib/site";
import { stageById } from "@/lib/content";
import { Rx, Status } from "./ui";

/** A text card for one experiment: status, reaction, stage and facility. */
export default function ExperimentCard({ e }: { e: Experiment }) {
  return (
    <Link href={`/experiments/${e.id}/`} className="exp-card">
      <Status status={e.status} />
      <Rx html={e.title} className="rx" />
      <span className="where">
        {stageById(e.stage).name}
        <br />
        {e.facility}
      </span>
    </Link>
  );
}
