"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { STAGES, stageById } from "@/lib/content";
import type { Experiment } from "@/lib/site";
import { reactionHtml } from "@/lib/format";
import ExperimentCard from "./experiment-card";

export default function ExperimentBrowser({ items }: { items: Experiment[] }) {
  const facilities = useMemo(() => [...new Set(items.map((e) => e.facility))].sort(), [items]);
  const [stage, setStage] = useState("all");
  const [facility, setFacility] = useState("all");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (STAGES.some((s) => s.id === h)) setStage(h);
  }, []);
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(
      (e) =>
        (stage === "all" || e.stage === stage) &&
        (facility === "all" || e.facility === facility) &&
        `${e.name} ${e.pi} ${e.facility}`.toLowerCase().includes(q),
    );
  }, [items, stage, facility, query]);
  const ongoing = filtered.filter((e) => e.status === "ongoing");
  const past = filtered.filter((e) => e.status === "past");
  const reset = () => {
    setStage("all");
    setFacility("all");
    setQuery("");
  };
  return (
    <>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Burning stage">
          <button aria-pressed={stage === "all"} onClick={() => setStage("all")}>All stages</button>
          {STAGES.map((s) => (
            <button key={s.id} aria-pressed={stage === s.id} onClick={() => setStage(s.id)}>
              {s.short}
            </button>
          ))}
        </div>
        <div className="fields">
          <select className="field" value={facility} onChange={(e) => setFacility(e.target.value)} aria-label="Facility">
            <option value="all">All facilities</option>
            {facilities.map((f) => <option key={f}>{f}</option>)}
          </select>
          <input type="search" className="field" placeholder="Search reaction or PI" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search experiments" />
        </div>
      </div>

      {ongoing.length > 0 && (
        <>
          <h2 className="block-title" id="ongoing">Ongoing ({ongoing.length})</h2>
          <div className="exp-cards">
            {ongoing.map((e) => <ExperimentCard key={e.id} e={e} />)}
          </div>
        </>
      )}
      {past.length > 0 && (
        <>
          <h2 className="block-title" id="past">Completed ({past.length})</h2>
          <div className="exp-list">
            {past.map((e) => (
              <Link key={e.id} href={`/experiments/${e.id}/`} className="exp-row">
                <strong dangerouslySetInnerHTML={{ __html: reactionHtml(e.title) }} />
                <span>{stageById(e.stage).name} · {e.facility}</span>
              </Link>
            ))}
          </div>
        </>
      )}
      {!filtered.length && (
        <div className="empty-state">
          No experiments match these filters.
          <button onClick={reset}>Clear filters</button>
        </div>
      )}
    </>
  );
}
