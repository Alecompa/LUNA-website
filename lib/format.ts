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

/** Display isotope masses and Greek reaction symbols in abstract text without changing its source. */
export const abstractNotationHtml = (html: string) => {
  const elements = new Set("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U".split(" "));
  // These trailing-number forms occur in imported abstracts as isotope notation.
  // Keep molecular formulas such as D2 distinct from isotope mass numbers.
  const trailingIsotopes = new Set(["Li6", "Li7", "Be7", "O18", "Na23", "Mg24", "H2", "He3", "He4"]);
  let scriptDepth = 0;
  return supHtml(html).split(/(<[^>]*>)/g).map(part => {
    if (part.startsWith("<")) {
      if (/^<(?:sup|sub)\b/i.test(part)) scriptDepth++;
      else if (/^<\/(?:sup|sub)>/i.test(part)) scriptDepth--;
      return part;
    }
    if (scriptDepth) return part;
    return part
      .replace(/\((alpha|a)(?=\s*,)/g, "(α")
      .replace(/,(\s*)(gamma|g|alpha|a)(?=\s*\))/g, (_, space, symbol) => `,${space}${symbol === "gamma" || symbol === "g" ? "γ" : "α"}`)
      .replace(/\b([A-Z][a-z]?)(\d{1,3})\b/g,
        (match, element, mass) => trailingIsotopes.has(match) ? `<sup>${mass}</sup>${element}` : match)
      .replace(/(^|[^\w.&])(\d{1,3})([A-Z][a-z]?)(?![A-Za-z])/g,
        (match, before, mass, element) => elements.has(element) ? `${before}<sup>${mass}</sup>${element}` : match);
  }).join("");
};

export const formatDate = (d?: string) =>
  d
    ? new Date(d).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
