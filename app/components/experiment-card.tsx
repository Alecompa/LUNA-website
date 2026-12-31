import Link from "next/link";
import type { Experiment } from "@/lib/site";
import { FACILITIES, FIGURES, stageById } from "@/lib/content";
import { asset } from "@/lib/paths";
import { Rx, Status } from "./ui";

/** A photo for the card: its dedicated cover, experiment photo, setup figure, or facility. */
const thumb = (e: Experiment) =>
  e.cardImage ||
  e.image ||
  (e.figures ?? []).map((f) => FIGURES[f]).find((f) => f.kind === "photo")?.src ||
  FACILITIES.find((f) => f.name === e.facility)?.image;

/** A card for one experiment: photo, status, reaction, stage and facility. */
export default function ExperimentCard({ e, squareCover = false }: { e: Experiment; squareCover?: boolean }) {
  const src = thumb(e);
  return (
    <Link href={`/experiments/${e.id}/`} className="exp-card">
      {src && (
        <span className="exp-thumb" style={squareCover ? { aspectRatio: "1 / 1" } : undefined}>
          <img src={asset(src)} alt="" loading="lazy" />
        </span>
      )}
      <span className="exp-body">
        <Status status={e.status} />
        <Rx html={e.title} className="rx" />
        <span className="where">
          {stageById(e.stage).name}
          <br />
          {e.facility}
        </span>
      </span>
    </Link>
  );
}
