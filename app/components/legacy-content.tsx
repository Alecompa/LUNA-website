import { supHtml } from "@/lib/format";
import { localHtml } from "@/lib/paths";

/** Re-levels archive headings so the highest one becomes <h{level}>. */
const relevel = (html: string, level: number) => {
  const found = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (!found.length) return html;
  const shift = level - Math.min(...found);
  return html.replace(/<(\/?)h([1-6])(?=[\s>])/g, (_, slash, n) =>
    `<${slash}h${Math.min(6, Math.max(1, Number(n) + shift))}`,
  );
};

export default function LegacyContent({
  html,
  level = 2,
  className = "",
}: {
  html: string;
  /** Heading level of the top heading inside this content. */
  level?: number;
  className?: string;
}) {
  return (
    <div
      className={`prose legacy-content ${className}`}
      dangerouslySetInnerHTML={{ __html: supHtml(relevel(localHtml(html), level)) }}
    />
  );
}
