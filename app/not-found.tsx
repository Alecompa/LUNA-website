import Link from "next/link";
export default function NotFound() {
  return (
    <section className="shell section page-end not-found" aria-labelledby="nf-title" data-pagefind-ignore="all">
      <h1 className="h1" id="nf-title">Page not found</h1>
      <p>This page has moved or no longer exists. These are the most visited parts of the site:</p>
      <div className="actions">
        <Link className="btn btn-primary" href="/experiments/">Experiments</Link>
        <Link className="btn btn-secondary" href="/publications/">Publications</Link>
        <Link className="btn btn-secondary" href="/reaction-rates/">Reaction rates</Link>
        <Link className="btn btn-secondary" href="/">Home</Link>
      </div>
    </section>
  );
}
