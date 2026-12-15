"use client";
import { Sup } from "../sup";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { Stage, StageId } from "@/lib/content";
import { networkFor } from "@/lib/networks";
import { reactionHtml } from "@/lib/format";
import NetworkChart, { type ExpInfo } from "./network-chart";

export type StageColumn = Stage & { items: { id: string; title: string; live: boolean }[] };

/** Stage columns; each opens its reaction network underneath. */
export default function StageExplorer({ columns, exps }: { columns: StageColumn[]; exps: Record<string, ExpInfo> }) {
  const [open, setOpen] = useState<StageId | null>(null);
  const current = columns.find((c) => c.id === open);
  const network = open ? networkFor(open) : undefined;

  // Deep link: /about/?network=cno#networks opens that network.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("network");
    if (q && columns.some((c) => c.id === q)) setOpen(q as StageId);
  }, [columns]);

  return (
    <>
      <div className="stages">
        {columns.map((s) => (
          <section key={s.id} className={open === s.id ? "stage open" : "stage"} aria-label={s.name}>
            <div className="stage-head">
              <h3>{s.name}</h3>
              <p><Sup text={s.where} /></p>
              <p className="t"><Sup text={s.temperature} /></p>
              <button
                className="stage-cta"
                aria-expanded={open === s.id}
                aria-controls="stage-network"
                aria-label={`${open === s.id ? "Close" : "Show"} the ${s.name} reaction network`}
                onClick={() => setOpen(open === s.id ? null : s.id)}
              >
                {open === s.id ? "Close network" : "Show network"} <ChevronDown size={15} aria-hidden />
              </button>
            </div>
            {s.items.length > 0 && (
              <ul>
                {s.items.map((e) => (
                  <li key={e.id}>
                    <Link
                      href={`/experiments/${e.id}/`}
                      className={e.live ? "live" : undefined}
                      dangerouslySetInnerHTML={{ __html: reactionHtml(e.title) + (e.live ? " · ongoing" : "") }}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <p className="stage-note">Temperatures are typical burning temperatures (MK = 10<sup>6</sup> K, GK = 10<sup>9</sup> K).</p>
      <div id="stage-network" className="stage-panel" hidden={!network}>
        {network && current && <NetworkChart network={network} exps={exps} />}
      </div>
    </>
  );
}
