import { publications } from "@/lib/publications";

export const dynamic = "force-static";

/** Every LUNA publication as one BibTeX file, newest first. */
export function GET() {
  const head = `% LUNA Collaboration publications (${publications.length})\n% References and complete author lists checked against publisher DOI records (30 December 2026).\n\n`;
  return new Response(head + publications.map((p) => p.bibtex).join("\n\n") + "\n", {
    headers: { "Content-Type": "application/x-bibtex; charset=utf-8" },
  });
}
