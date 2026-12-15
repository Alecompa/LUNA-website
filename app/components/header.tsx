"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { asset } from "@/lib/paths";

const links = [
  ["Experiments", "/experiments/"],
  ["Publications", "/publications/"],
  ["Reaction rates", "/reaction-rates/"],
  ["Facilities", "/facilities/"],
  ["Collaboration", "/collaboration/"],
  ["News", "/news/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const current = (href: string) =>
    path.startsWith(href.replace(/\/$/, "")) ? "page" : undefined;
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="LUNA home" onClick={() => setOpen(false)}>
          <img src={asset("/logo_v5h.png")} alt="LUNA" width="88" height="42" />
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "nav is-open" : "nav"}>
          {links.map(([name, href]) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
          <Link href="/search/" className="nav-search" aria-current={current("/search/")} onClick={() => setOpen(false)}>
            <Search size={18} aria-hidden />
            <span>Search</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
