"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { asset } from "@/lib/paths";

// The same groups as the footer. On phones each group is a titled section.
const groups = [
  {
    name: "Research",
    links: [
      ["Experiments", "/experiments/"],
      ["Facilities", "/facilities/"],
      ["Publications", "/publications/"],
      ["Reaction rates", "/reaction-rates/"],
      ["Theses", "/theses/"],
    ],
  },
  {
    name: "Collaboration",
    links: [
      ["People and institutions", "/collaboration/"],
      ["Work with us", "/work-with-us/"],
      ["News", "/news/"],
      ["About LUNA", "/about/"],
    ],
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const path = usePathname();
  const isCurrent = (href: string) => path.startsWith(href.replace(/\/$/, ""));
  const current = (href: string) => (isCurrent(href) ? "page" : undefined);
  const close = () => {
    setOpen(false);
    setMenu(null);
  };

  // An open menu closes on an outside click, and on Escape (focus returns to its button).
  useEffect(() => {
    if (!menu) return;
    const onClick = (e: MouseEvent) => {
      if (!nav.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.getElementById(`nav-btn-${menu}`)?.focus();
      setMenu(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="LUNA home" onClick={close}>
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
        <nav id="main-nav" ref={nav} aria-label="Main" className={open ? "nav is-open" : "nav"}>
          {groups.map((g) => {
            const id = g.name.toLowerCase();
            const active = g.links.some(([, href]) => isCurrent(href));
            return (
              <div key={id} className={`nav-group${menu === id ? " is-open" : ""}${active ? " is-active" : ""}`}>
                <button
                  id={`nav-btn-${id}`}
                  type="button"
                  className="nav-group-btn"
                  aria-expanded={menu === id}
                  aria-controls={`nav-menu-${id}`}
                  onClick={() => setMenu(menu === id ? null : id)}
                >
                  {g.name}
                  <ChevronDown size={16} aria-hidden />
                </button>
                <span className="nav-group-label" aria-hidden>{g.name}</span>
                <ul id={`nav-menu-${id}`} className="nav-menu" aria-label={g.name}>
                  {g.links.map(([name, href]) => (
                    <li key={href}>
                      <Link href={href} aria-current={current(href)} onClick={close}>{name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <Link href="/contact/" className="nav-link" aria-current={current("/contact/")} onClick={close}>Contact</Link>
          <Link href="/search/" className="nav-search" aria-current={current("/search/")} onClick={close}>
            <Search size={18} aria-hidden />
            <span>Search</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
