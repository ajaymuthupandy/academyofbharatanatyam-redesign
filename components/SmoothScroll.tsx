"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerH = () => (document.querySelector(".header") as HTMLElement | null)?.offsetHeight ?? 0;
    const lenis = reduce ? null : new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#top" ? document.body : document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const y = id === "#top" ? 0 : (el as HTMLElement).getBoundingClientRect().top + window.scrollY - headerH();
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo(0, y);
      history.replaceState(null, "", id === "#top" ? " " : id);
    };
    document.addEventListener("click", onClick);
    const footer = document.querySelector(".footer") as HTMLElement | null;
    const ro = new ResizeObserver(() => {
      if (footer) document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);
    window.addEventListener("load", () => ScrollTrigger.refresh());
    return () => {
      document.removeEventListener("click", onClick);
      ro.disconnect();
      lenis?.destroy();
    };
  }, []);
  return null;
}
