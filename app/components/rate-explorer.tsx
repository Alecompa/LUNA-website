"use client";
import { Rx } from "./ui";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { asset } from "@/lib/paths";
import LegacyContent from "./legacy-content";

type Rate = {
  id: string;
  label: string;
  rows: number[][];
  columns: string[];
  html: string;
  validMax: number;
};

const fmt = (n: number) => (n === 0 ? "0" : n.toExponential(3));
/** Column pairs (lower, upper) for the 1σ, 2σ and 3σ bands; the median is column 4. */
const BANDS = [[3, 5], [2, 6], [1, 7]] as const;
const niceStep = (span: number) => [0.05, 0.1, 0.2, 0.25, 0.5, 1].find((s) => span / s <= 6) ?? 1;

/** Ratio of each band edge to the median, against temperature (log axis). */
function UncertaintyPlot({ rate }: { rate: Rate }) {
  const [W, setW] = useState(760);
  const ref = useRef<SVGSVGElement>(null);
  // Draw at the rendered width so text keeps its real size on phones.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(300, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const rows = rate.rows.filter((r) => r[4] > 0);
  const H = W < 560 ? 280 : 320, L = 56, R = 16, T = 16, B = 48;
  const pw = W - L - R, ph = H - T - B;
  const lo = Math.min(...rows.map((r) => r[1] / r[4])), hi = Math.max(...rows.map((r) => r[7] / r[4]));
  const step = niceStep(hi - lo);
  const ymin = Math.floor(lo / step) * step, ymax = Math.ceil(hi / step) * step;
  const xmin = Math.log10(rows[0][0]), xmax = Math.log10(rows.at(-1)![0]);
  const x = (t: number) => L + ((Math.log10(t) - xmin) / (xmax - xmin)) * pw;
  const y = (v: number) => T + ((ymax - v) / (ymax - ymin)) * ph;
  const path = (c: number) => rows.map((r, i) => `${i ? "L" : "M"}${x(r[0]).toFixed(1)},${y(r[c] / r[4]).toFixed(1)}`).join("");
  const band = ([a, b]: readonly [number, number]) =>
    `${path(a)}L${[...rows].reverse().map((r) => `${x(r[0]).toFixed(1)},${y(r[b] / r[4]).toFixed(1)}`).join("L")}Z`;
  const yticks = Array.from({ length: Math.round((ymax - ymin) / step) + 1 }, (_, i) => +(ymin + i * step).toFixed(2));
  const xticks = Array.from({ length: Math.floor(xmax) - Math.ceil(xmin) + 1 }, (_, i) => 10 ** (Math.ceil(xmin) + i));
  const quantiles = rate.columns[0].endsWith("%");
  const labels = BANDS.map(([a, b], i) =>
    quantiles ? `${rate.columns[a - 1]}–${rate.columns[b - 1]}` : `±${i + 1}σ`,
  );
  return (
    <figure className="rate-plot">
      <svg ref={ref} className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="unc-title">
        <title id="unc-title">{`${rate.label}: lower and upper rate limits divided by the median, against temperature`}</title>
        {yticks.map((v) => (
          <g key={v}>
            <path className={v === 1 ? "grid unity" : "grid"} d={`M${L} ${y(v)}H${W - R}`} />
            <text x={L - 10} y={y(v) + 5} textAnchor="end">{v}</text>
          </g>
        ))}
        {xticks.map((v) => (
          <g key={v}>
            <path className="grid" d={`M${x(v)} ${T}V${H - B}`} />
            <text x={x(v)} y={H - B + 22} textAnchor="middle">{v}</text>
          </g>
        ))}
        {[...BANDS].reverse().map((b, i) => (
          <path key={b[0]} className={`band b${3 - i}`} d={band(b)} />
        ))}
        <path className="median-line" d={path(4)} />
        <text x={L + pw / 2} y={H - 6} textAnchor="middle">Temperature (GK)</text>
      </svg>
      <figcaption className="chart-legend">
        <span className="lg-median">Median (ratio 1)</span>
        {labels.map((l, i) => (
          <span key={l} className={`lg-b${i + 1}`}>{l}</span>
        ))}
      </figcaption>
    </figure>
  );
}

export default function RateExplorer({
  rates,
  unavailable,
}: {
  rates: Rate[];
  /** Reactions listed without a numerical table, with their experiment page if any. */
  unavailable: { label: string; href?: string }[];
}) {
  const [id, setId] = useState("13Can16O");
  // Deep link: /reaction-rates/?rate=12Cpg13N opens that table.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("rate");
    if (q && rates.some((r) => r.id === q)) setId(q);
  }, [rates]);
  const rate = rates.find((r) => r.id === id)!;
  const tabulated = rate.rows.filter((r) => r[4] > 0);
  const zeros = rate.rows.length - tabulated.length;
  return (
    <div className="shell rate-workspace page-end">
      <aside className="rate-sidebar">
        <h2>Reactions with tables</h2>
        {rates.map((r) => (
          <button key={r.id} aria-pressed={id === r.id} onClick={() => setId(r.id)}>
            <Rx html={r.label} />
            <small>{r.rows[0][0]}–{r.validMax} GK</small>
          </button>
        ))}
        <div className="unavailable-rates">
          <h2>Catalogue only</h2>
          <p>Measured by LUNA; no numerical table was supplied. See the experiment and its papers.</p>
          <ul>
            {unavailable.map((u) => (
              <li key={u.label}>{u.href ? <Link href={u.href}><Rx html={u.label} /></Link> : <Rx html={u.label} />}</li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="rate-main">
        <section className="rate-panel" aria-labelledby="rate-title">
          <h2 id="rate-title" className="rate-title"><Rx html={rate.label} /></h2>
          <p className="rate-meta">
            Thermonuclear rate N<sub>A</sub>⟨σv⟩ in cm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup> at {tabulated.length} temperatures
            from {tabulated[0][0]} to {tabulated.at(-1)![0]} GK, with
            {rate.columns[0].endsWith("%") ? " quantiles " : " ±1, 2 and 3σ limits "}
            as published.
          </p>
          <div className="downloads">
            <a className="btn btn-primary" href={asset(`/data/rates/${id}.csv`)} download>
              <Download size={16} aria-hidden /> Download CSV
            </a>
            <a className="btn btn-secondary" href={asset(`/data/rates/${id}.txt`)} download>Original table</a>
            <a className="btn btn-secondary" href={asset(`/data/rates/${id}.zip`)} download>ZIP archive</a>
          </div>
          <div className="cite">
            <h3>Method and reference</h3>
            <LegacyContent
              level={4}
              html={rate.html
                .replace(/^\s*<div>\s*<p>\s*(?:<b>[\s\S]*?<\/b>\s*)+<\/p>/, "<div>") // repeated reaction name
                .replace(/<p>\s*(?:<[^>]+>)*\s*(?:VIEW|DOWNLOAD)[\s\S]*?<\/p>/g, "")}
            />
            <p className="rate-notes">Please cite this reference when you use the table.</p>
          </div>
        </section>

        <section className="rate-panel" aria-labelledby="unc-h">
          <h3 id="unc-h" className="rate-sub">Uncertainty relative to the median</h3>
          <p className="rate-notes">
            Lower and upper limits divided by the median rate. A band of 0.9–1.1 means the rate is known to ±10 % at that temperature.
          </p>
          <UncertaintyPlot rate={rate} />
        </section>

        <section className="rate-panel" aria-labelledby="table-h">
          <h3 id="table-h" className="rate-sub">Rate table</h3>
          {zeros > 0 && (
            <p className="notice">
              The {zeros} rows above {tabulated.at(-1)![0]} GK hold zeros in every column of the source table. They are kept in the
              table and downloads and left out of the plot.
            </p>
          )}
          <div className="table-scroll">
            <table className="rate-table">
              <caption className="sr-only"><Rx html={rate.label} />. Temperature in GK; rates in cm<sup>3</sup> mol<sup>−1</sup> s<sup>−1</sup>.</caption>
              <thead>
                <tr>
                  <th scope="col">T (GK)</th>
                  {rate.columns.map((c) => <th scope="col" key={c}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {rate.rows.map((r) => (
                  <tr key={r[0]} className={r[4] === 0 ? "zero" : undefined}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((v, i) => <td key={i} className={i === 3 ? "median" : undefined}>{fmt(v)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
