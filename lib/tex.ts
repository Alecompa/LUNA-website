// Turns the simple inline math found in news and abstracts into plain HTML set
// in the site's typeface: LaTeX ($^{14}$N(p,$\gamma$)$^{15}$O) and MathML
// (publisher abstracts). Covers the notation of nuclear astrophysics: isotopes,
// reactions, sub/superscripts, Greek letters and common operators. Anything
// it does not know is dropped rather than shown as code.

const GREEK: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ",
  eta: "η", theta: "θ", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π",
  rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ",
  Phi: "Φ", Psi: "Ψ", Omega: "Ω",
};
const SYMBOLS: Record<string, string> = {
  pm: "±", mp: "∓", times: "×", cdot: "·", rightarrow: "→", to: "→", leftarrow: "←",
  geq: "≥", ge: "≥", leq: "≤", le: "≤", simeq: "≃", sim: "∼", approx: "≈", neq: "≠",
  lesssim: "≲", gtrsim: "≳", odot: "⊙", sun: "⊙", infty: "∞", propto: "∝", ll: "≪",
  gg: "≫", prime: "′", circ: "°", ldots: "…", dots: "…", langle: "⟨", rangle: "⟩",
  "%": "%", "&": "&amp;", "#": "#", "$": "$", "{": "{", "}": "}", ",": " ",
  ";": " ", ":": " ", "!": "", " ": " ", quad: " ", qquad: "  ",
};
// Operators that get a space on each side in math.
const RELATIONS = new Set(["pm", "mp", "times", "rightarrow", "to", "leftarrow", "geq", "ge", "leq", "le", "simeq", "sim", "approx", "neq", "lesssim", "gtrsim", "ll", "gg", "propto"]);
// Commands whose argument is shown as plain text.
const TEXT = new Set(["rm", "mathrm", "textrm", "text", "mbox", "mathit", "textit", "it", "em", "emph", "bf", "mathbf", "textbf", "mathsf", "operatorname"]);

const escape = (s: string) => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Converts one LaTeX fragment; `math` decides whether ^ and _ are scripts. */
function latex(src: string, math: boolean): string {
  let i = 0;
  const group = (): string => {
    // Reads one argument: {…}, a command or one character.
    while (src[i] === " ") i++;
    if (src[i] === "{") {
      i++;
      const out = run("}");
      i++;
      return out;
    }
    if (src[i] === "\\") return command();
    return escape(src[i++] ?? "");
  };
  const command = (): string => {
    i++; // backslash
    const name = /[A-Za-z]/.test(src[i] ?? "") ? src.slice(i).match(/^[A-Za-z]+/)![0] : src[i] ?? "";
    i += name.length;
    if (name === "textsuperscript") return `<sup>${group()}</sup>`;
    if (name === "textsubscript") return `<sub>${group()}</sub>`;
    if (TEXT.has(name)) return src[i] === "{" || src[i] === " " && src[i + 1] === "{" ? group() : "";
    const sym = GREEK[name] ?? SYMBOLS[name] ?? "";
    return math && RELATIONS.has(name) ? ` ${sym} ` : sym;
  };
  const run = (stop?: string): string => {
    let out = "";
    while (i < src.length && src[i] !== stop) {
      const c = src[i];
      if (c === "\\") out += command();
      else if (math && (c === "^" || c === "_")) {
        i++;
        const tag = c === "^" ? "sup" : "sub";
        out += `<${tag}>${group()}</${tag}>`;
      } else if (c === "{") {
        i++;
        out += run("}");
        i++;
      } else if (math && c === " ") {
        i++; // LaTeX ignores spaces in math
      } else if (math && "=<>".includes(c)) {
        out += ` ${escape(c)} `;
        i++;
      } else if (c === "~") {
        out += " ";
        i++;
      } else {
        out += math ? escape(c) : c;
        i++;
      }
    }
    return out;
  };
  return run();
}

type Node = { name: string; kids: Node[]; text?: string };

/** Converts a MathML fragment into inline HTML. */
function mathml(src: string): string {
  const root: Node = { name: "root", kids: [] };
  const stack = [root];
  for (const t of src.match(/<[^>]+>|[^<]+/g) ?? []) {
    const top = stack[stack.length - 1];
    if (!t.startsWith("<")) top.kids.push({ name: "#text", kids: [], text: t });
    else if (t.startsWith("</")) { if (stack.length > 1) stack.pop(); }
    else {
      const node: Node = { name: t.match(/^<([\w:-]+)/)?.[1].replace(/^mml:/, "") ?? "", kids: [] };
      top.kids.push(node);
      if (!t.endsWith("/>")) stack.push(node);
    }
  }
  const r = (n?: Node): string => {
    if (!n) return "";
    const k = n.kids.filter((c) => c.name !== "#text" || c.text!.trim() || n.name.match(/^m[ion]|mtext/));
    switch (n.name) {
      case "#text": return n.text!;
      case "mo": {
        const op = k.map(r).join("").trim();
        return /^(=|&gt;|&lt;|>|<|±|×|≈|≤|≥|→|∼|≃)$/.test(op) ? ` ${op} ` : op;
      }
      case "msub": return `${r(k[0])}<sub>${r(k[1])}</sub>`;
      case "msup": return `${r(k[0])}<sup>${r(k[1])}</sup>`;
      case "msubsup": return `${r(k[0])}<sub>${r(k[1])}</sub><sup>${r(k[2])}</sup>`;
      case "mfrac": return `${r(k[0])}/${r(k[1])}`;
      case "msqrt": return `√(${k.map(r).join("")})`;
      case "mspace": return " ";
      case "none": case "mprescripts": return "";
      case "mmultiscripts": {
        const split = k.findIndex((c) => c.name === "mprescripts");
        const post = split < 0 ? k.slice(1) : k.slice(1, split);
        const pre = split < 0 ? [] : k.slice(split + 1);
        const scripts = (list: Node[]) => {
          let out = "";
          for (let j = 0; j < list.length; j += 2) {
            const sub = r(list[j]), sup = r(list[j + 1]);
            out += (sup ? `<sup>${sup}</sup>` : "") + (sub ? `<sub>${sub}</sub>` : "");
          }
          return out;
        };
        return scripts(pre) + r(k[0]) + scripts(post);
      }
      default: return k.map(r).join("");
    }
  };
  return r(root);
}

/** Inline HTML for text that mixes LaTeX ($…$), MathML and light markup. */
export function texToHtml(input: string): string {
  return input
    .replace(/<(mml:)?math[\s\S]*?<\/(mml:)?math>/g, (m) => mathml(m))
    .replace(/<\/?(inline-formula|alternatives|tex-math)[^>]*>/g, "")
    .replace(/<(\/?)bold>/g, "<$1b>")
    .replace(/<(\/?)italic>/g, "<$1i>")
    .split(/(\$[^$]+\$)/)
    .map((part) => (part.startsWith("$") && part.endsWith("$") && part.length > 1 ? latex(part.slice(1, -1), true) : latex(part, false)))
    .join("")
    .replace(/<\/sup><sup>/g, "")
    .replace(/<\/sub><sub>/g, "")
    .replace(/[ \u00a0]{2,}/g, " ")
    .replace(/<sup>-/g, "<sup>−")
    .replace(/\( /g, "(")
    .replace(/ \)/g, ")");
}
