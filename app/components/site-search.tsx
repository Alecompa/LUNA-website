"use client";
import { useEffect, useRef, useState } from "react";
import { basePath } from "@/lib/paths";

// Pagefind builds its index from the exported HTML (`npm run export:html`)
// and searches it in the browser; there is no server.
type Pagefind = {
  options: (o: { baseUrl: string }) => Promise<void>;
  debouncedSearch: (q: string) => Promise<{ results: { data: () => Promise<Hit> }[] } | null>;
};
type Hit = { url: string; excerpt: string; meta: { title?: string } };

const SECTIONS: [RegExp, string][] = [
  [/^\/publications\/./, "Publication"],
  [/^\/experiments\/./, "Experiment"],
  [/^\/news\/./, "News"],
  [/^\/reaction-rates\//, "Reaction rates"],
  [/^\/facilities\//, "Facilities"],
  [/^\/collaboration\//, "Collaboration"],
  [/^\/theses\//, "Theses"],
];
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Index text is plain: set mass numbers (22Ne, 3He) as superscripts again.
const isotopes = (html: string) =>
  html.replace(/(^|[\s()+,/·>])(\d{1,3})([A-Z][a-z]?)(?=[\s(),+/<.:;]|$)/g, "$1<sup>$2</sup>$3");

const section = (path: string) => SECTIONS.find(([re]) => re.test(path))?.[1] ?? "Page";

let loading: Promise<Pagefind | null> | undefined;
const loadPagefind = () =>
  (loading ??= import(/* webpackIgnore: true */ `${basePath}/pagefind/pagefind.js`)
    .then(async (pf: Pagefind) => {
      await pf.options({ baseUrl: `${basePath}/` });
      return pf;
    })
    .catch(() => null));

export default function SiteSearch() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [total, setTotal] = useState(0);
  const [missing, setMissing] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q") ?? "";
    setQuery(q);
    input.current?.focus();
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
    if (!query.trim()) {
      setHits(null);
      return;
    }
    let live = true;
    loadPagefind().then(async (pf) => {
      if (!pf) return live && setMissing(true);
      const res = await pf.debouncedSearch(query);
      if (!res || !live) return;
      const data = await Promise.all(res.results.slice(0, 25).map((r) => r.data()));
      if (!live) return;
      setTotal(res.results.length);
      setHits(data);
    });
    return () => {
      live = false;
    };
  }, [query]);

  return (
    <div className="site-search">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q" className="sr-only">Search the site</label>
        <input
          ref={input}
          id="q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="For example 22Ne, screening or Bellotti"
          autoComplete="off"
        />
      </form>
      {missing && (
        <p className="search-note">The search index is built with the static export (npm run export:html).</p>
      )}
      {hits && (
        <p className="search-note" aria-live="polite">
          {total === 0 ? "No results." : `${total} result${total === 1 ? "" : "s"}${total > hits.length ? `, the first ${hits.length} shown` : ""}.`}
        </p>
      )}
      {hits && hits.length > 0 && (
        <ol className="search-results">
          {hits.map((h) => {
            const path = basePath && h.url.startsWith(basePath) ? h.url.slice(basePath.length) : h.url;
            return (
              <li key={h.url}>
                <span className="tag">{section(path)}</span>
                <a href={h.url} dangerouslySetInnerHTML={{ __html: isotopes(esc(h.meta.title ?? path)) }} />
                <p dangerouslySetInnerHTML={{ __html: isotopes(h.excerpt) }} />
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
