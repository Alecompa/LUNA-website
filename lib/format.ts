// Unicode superscripts cannot be shown as they are: Hanken Grotesk sets ¹ ² ³
// higher than ⁰ ⁴–⁹, so "²⁸Si" looks broken. Every run becomes <sup> with plain
// digits, which renders evenly. Source data can keep writing ²⁸Si.
// A run may be a comma list such as ¹⁰,¹¹B, kept in one superscript.
const SUP_RUN = /[\u00B2\u00B3\u00B9\u2070\u2074-\u207B]+(?:,[\u00B2\u00B3\u00B9\u2070\u2074-\u207B]+)*/g;
const SUP_DIGIT: Record<string, string> = {
  "\u2070": "0", "\u00B9": "1", "\u00B2": "2", "\u00B3": "3", "\u2074": "4", "\u2075": "5",
  "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9", "\u207A": "+", "\u207B": "−",
};
const plainDigits = (run: string) => [...run].map((c) => SUP_DIGIT[c] ?? c).join("");

/** HTML with Unicode superscripts turned into <sup>, in text only (tags are left alone). */
export const supHtml = (html: string) =>
  html.replace(new RegExp(`(<[^>]*>)|(${SUP_RUN.source})`, "g"), (_, tag, run) => tag ?? `<sup>${plainDigits(run)}</sup>`);

/** Plain text split into normal and superscript parts, for JSX and SVG. */
export const supParts = (text: string) => {
  const parts: { text: string; sup: boolean }[] = [];
  let last = 0;
  for (const m of text.matchAll(SUP_RUN)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index), sup: false });
    parts.push({ text: plainDigits(m[0]), sup: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), sup: false });
  return parts;
};

/** Superscript mass numbers in reaction strings, e.g. 14N(p,γ)15O or ¹⁴N(p,γ)¹⁵O. */
export const reactionHtml = (s: string) =>
  supHtml(
    /<sup>/.test(s)
      ? s
      : s.replace(
          /(^|[\s()+,/·]|and )(\d{1,2})([A-Z][a-z]?)/g,
          (_, pre, a, el) => `${pre}<sup>${a}</sup>${el}`,
        ),
  );

export const formatDate = (d?: string) =>
  d
    ? new Date(d).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
