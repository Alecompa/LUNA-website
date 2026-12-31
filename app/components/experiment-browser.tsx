"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FACILITIES, STAGES, stageById } from "@/lib/content";
import type { Experiment } from "@/lib/site";
import { reactionHtml } from "@/lib/format";
import ExperimentCard from "./experiment-card";

export default function ExperimentBrowser({ items }: { items: Experiment[] }) {
  const [stage, setStage] = useState("all");
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (STAGES.some((s) => s.id === h)) setStage(h);
  }, []);
  const filtered = useMemo(() => items.filter((e) => stage === "all" || e.stage === stage), [items, stage]);
  const ongoing = filtered.filter((e) => e.status === "ongoing");
  const past = filtered.filter((e) => e.status === "past");
  const acceleratorNames = [...new Set([...FACILITIES.slice().reverse().map((f) => f.name), ...past.map((e) => e.facility)])];
  const completedGroups = acceleratorNames
    .map((name) => ({ name, experiments: past.filter((e) => e.facility === name) }))
    .filter((group) => group.experiments.length > 0);
  const reset = () => {
    setStage("all");
  };
  return (
    <>
      <div className="toolbar toolbar-experiments">
        <div className="filters" role="group" aria-label="Burning stage">
          <button aria-pressed={stage === "all"} onClick={() => setStage("all")}>All stages</button>
          {STAGES.map((s) => (
            <button key={s.id} aria-pressed={stage === s.id} onClick={() => setStage(s.id)}>
              {s.short}
            </button>
          ))}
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
          <div className="exp-groups">
            {completedGroups.map(({ name, experiments }) => (
              <section key={name} className="exp-group" aria-label={`${name} completed experiments`}>
                <div className="exp-group-heading">
                  <h3>{name}</h3>
                  <span>{experiments.length} {experiments.length === 1 ? "experiment" : "experiments"}</span>
                </div>
                <div className="exp-list">
                  {experiments.map((e) => (
                    <Link key={e.id} href={`/experiments/${e.id}/`} className="exp-row">
                      <strong dangerouslySetInnerHTML={{ __html: reactionHtml(e.title) }} />
                      <span>{stageById(e.stage).name}</span>
                    </Link>
                  ))}
                </div>
              </section>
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
