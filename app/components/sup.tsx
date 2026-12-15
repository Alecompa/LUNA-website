import { supParts } from "@/lib/format";

/** Plain text with any Unicode superscripts (²⁸Si, 10⁻⁶) set as <sup>. */
export function Sup({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <>
      {supParts(text).map((p, i) => (p.sup ? <sup key={i}>{p.text}</sup> : p.text))}
    </>
  );
}

/** The same for SVG <text>: superscripts as raised, smaller tspans. */
export function SvgSup({ text }: { text: string }) {
  return (
    <>
      {supParts(text).map((p, i) =>
        p.sup ? <tspan key={i} baselineShift="super" fontSize="70%">{p.text}</tspan> : p.text,
      )}
    </>
  );
}
