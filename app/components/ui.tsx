import { Sup } from "./sup";
import Link from "next/link";
import { stageById, REVIEWS, type Figure, type StageId } from "@/lib/content";
import { asset } from "@/lib/paths";
import { reactionHtml } from "@/lib/format";
import Zoomable from "./zoomable";

/** A reaction written with superscript mass numbers, e.g. 14N(p,γ)15O. */
export const Rx = ({
  html,
  as: Tag = "span",
  className,
}: {
  html: string;
  as?: "span" | "h1" | "h2" | "h3" | "strong";
  className?: string;
}) => (
  <Tag
    className={className}
    dangerouslySetInnerHTML={{ __html: reactionHtml(html) }}
  />
);

/** Burning stage, as plain text. */
export const StageTag = ({ id }: { id: StageId }) => (
  <span className="tag">{stageById(id).name}</span>
);

/** Experiment status, as plain text; ongoing work is set in the accent colour. */
export const Status = ({ status }: { status: string }) =>
  status === "ongoing" ? (
    <span className="status ongoing">Ongoing</span>
  ) : (
    <span className="status">Completed</span>
  );

export function PageHead({
  crumbs = [],
  title,
  lead,
  children,
}: {
  crumbs?: [string, string?][];
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="shell">
        <nav className="crumbs" aria-label="Breadcrumb" data-pagefind-ignore>
          <Link href="/">Home</Link>
          {crumbs.map(([label, href]) => [
            <span key={`${label}-sep`} aria-hidden>/</span>,
            href ? (
              <Link key={label} href={href}>{label}</Link>
            ) : (
              <span key={label} aria-current="page">{label}</span>
            ),
          ])}
        </nav>
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

/** A review figure or archive image, shown whole, with its source. */
export function Fig({
  figure,
  cover,
  className = "",
  showCaption = true,
}: {
  figure: Figure;
  cover?: boolean;
  className?: string;
  showCaption?: boolean;
}) {
  const credit =
    figure.source && figure.source !== "archive"
      ? REVIEWS[figure.source].short
      : "LUNA archive";
  return (
    <figure className={`fig ${className}`}>
      <Zoomable
        src={asset(figure.src)}
        alt={figure.caption}
        caption={showCaption ? figure.caption : undefined}
        width={figure.w}
        height={figure.h}
        className={`fig-frame ${cover ? "cover" : figure.kind}`}
      />
      {showCaption && (
        <figcaption>
          <Sup text={figure.caption} />
          <cite>{credit}</cite>
        </figcaption>
      )}
    </figure>
  );
}
