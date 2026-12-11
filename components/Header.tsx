"use client";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="header">
      <a href="#top" className="header__logo" aria-label="Academy of Bharata Natyam — home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo.png" alt="Academy of Bharata Natyam, established 1948" width={2560} height={640} />
      </a>
      <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}
             className={`${active === n.href.slice(1) ? "is-active" : ""} ${n.href === "#contact" ? "nav__cta" : ""}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <button className={`burger ${open ? "open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </header>
  );
}
