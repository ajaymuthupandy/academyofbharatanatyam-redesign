"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  { src: "/img/kamakshi-solo.webp", cap: "Kamakshi Amba", pos: "60% 30%" },
  { src: "/img/poothana.webp", cap: "Poothana Moksham", pos: "50% 30%" },
  { src: "/img/duo-leap.webp", cap: "On stage, Bangalore", pos: "65% 50%" },
  { src: "/img/kamakshi-seated.webp", cap: "Kamakshi Amba", pos: "55% 60%" },
];
const opt = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=88`;
const Arrow = () => (<svg viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>);

// deterministic pseudo-random so server and client markup match
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const [cols, rows] = [7, 5];
  const tiles = useMemo(() => Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    const dx = (c + 0.5) / cols - 0.5, dy = (r + 0.5) / rows - 0.5;
    return { i, c, r, dx, dy, a: rnd(i, 1), b: rnd(i, 2), d: rnd(i, 3) };
  }), [cols, rows]);
  const [shown, setShown] = useState(0);
  const [img, setImg] = useState(0);
  const busy = useRef(false);

  // scattered state used for intro and slide changes
  const scatter = (t: (typeof tiles)[number], power = 1) => ({
    x: t.dx * (260 + t.a * 320) * power,
    y: t.dy * (260 + t.b * 320) * power,
    z: (300 + t.d * 900) * power,
    rotationX: (t.b - 0.5) * 140 * power,
    rotationY: (t.a - 0.5) * 140 * power,
    rotationZ: (t.d - 0.5) * 40 * power,
    opacity: 0,
  });

  useGSAP(() => {
    const inner = gsap.utils.toArray<HTMLElement>(".sh__i", root.current);
    const shell = gsap.utils.toArray<HTMLElement>(".sh__s", root.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.from(".hero__h1 .line > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.09, delay: 0.1 });
    gsap.from(".hero__fade", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.45 });
    if (reduce) return;

    // 1. intro: fragments fly in from depth and lock together
    inner.forEach((el, k) => gsap.from(el, {
      ...scatter(tiles[k], 1.2), duration: 1.8, ease: "expo.out",
      delay: 0.15 + Math.hypot(tiles[k].dx, tiles[k].dy) * 0.9,
    }));

    // 2. scroll: exploded view as the hero leaves the screen (scrubbed, no pin)
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
    });
    shell.forEach((el, k) => {
      const t = tiles[k];
      tl.to(el, {
        x: t.dx * (120 + t.a * 260), y: t.dy * (120 + t.b * 200),
        z: 60 + t.d * 280, rotationX: (t.b - 0.5) * 40, rotationY: (t.a - 0.5) * 40,
        ease: "none",
      }, 0);
    });
  }, { scope: root });

  // measure the visual so every fragment shows an exact slice of one image
  useEffect(() => {
    const el = visual.current;
    if (!el) return;
    const set = () => {
      el.style.setProperty("--W", `${el.clientWidth}px`);
      el.style.setProperty("--H", `${el.clientHeight}px`);
    };
    set();
    const ro = new ResizeObserver(set); ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // preload every slide so a swap never shows a blank fragment
  useEffect(() => { slides.forEach((s) => { const i = new Image(); i.src = opt(s.src); }); }, []);

  const go = (n: number) => {
    if (n === shown || busy.current || !root.current) return;
    busy.current = true;
    setShown(n);
    const inner = gsap.utils.toArray<HTMLElement>(".sh__i", root.current);
    const tl = gsap.timeline({ onComplete: () => { busy.current = false; } });
    inner.forEach((el, k) => tl.to(el, {
      ...scatter(tiles[k], 0.8), duration: 0.75, ease: "power3.in",
    }, (1 - Math.hypot(tiles[k].dx, tiles[k].dy)) * 0.25));
    tl.add(() => setImg(n));
    tl.addLabel("re", "+=0.05");
    inner.forEach((el, k) => tl.to(el, {
      x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, rotationZ: 0, opacity: 1, duration: 1.3, ease: "expo.out",
    }, `re+=${(Math.hypot(tiles[k].dx, tiles[k].dy) * 0.4).toFixed(3)}`));
  };

  useEffect(() => {
    const t = setTimeout(() => go((shown + 1) % slides.length), 5600);
    return () => clearTimeout(t);
  });

  // 3. pointer: fragments near the cursor lift toward the viewer and part
  useEffect(() => {
    const el = visual.current;
    const host = root.current;
    if (!el || !host || window.matchMedia("(hover: none)").matches) return;
    const outer = gsap.utils.toArray<HTMLElement>(".sh", el);
    const tilt = el.querySelector(".hero__tilt") as HTMLElement;
    const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: "power3" });
    const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: "power3" });
    const q = outer.map((o) => ({
      x: gsap.quickTo(o, "x", { duration: 0.7, ease: "power3" }),
      y: gsap.quickTo(o, "y", { duration: 0.7, ease: "power3" }),
      z: gsap.quickTo(o, "z", { duration: 0.7, ease: "power3" }),
    }));
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * 7); rx(-py * 6);
      tiles.forEach((t, k) => {
        const ddx = t.dx - px, ddy = t.dy - py;
        const dist = Math.hypot(ddx, ddy);
        const f = Math.max(0, 1 - dist / 0.45);
        q[k].z(f * (90 + t.d * 60));
        q[k].x(ddx * f * 60);
        q[k].y(ddy * f * 60);
      });
    };
    const leave = () => { rx(0); ry(0); q.forEach((v) => { v.x(0); v.y(0); v.z(0); }); };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, [tiles]);

  return (
    <section ref={root} id="top" className="frame hero">
      <div ref={visual} className="hero__visual">
        <div className="hero__tilt">
          <div className="shatter" style={{ ["--c" as string]: cols, ["--r" as string]: rows }}>
            {tiles.map((t) => (
              <div key={t.i} className="sh" style={{ left: `${(t.c / cols) * 100}%`, top: `${(t.r / rows) * 100}%` }}>
                <div className="sh__s">
                  <div className="sh__i">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={opt(slides[img].src)} alt={t.i === 0 ? slides[img].cap : ""} draggable={false}
                      style={{ left: `calc(${-t.c} * var(--W) / ${cols})`, top: `calc(${-t.r} * var(--H) / ${rows})`, objectPosition: slides[img].pos }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__text">
        <h1 className="hero__h1">
          <span className="line"><span>Pandanallur</span></span>
          <span className="line"><span><em>Bharata Natyam</em></span></span>
          <span className="line"><span>since 1948</span></span>
        </h1>
        <p className="lede hero__fade">
          Four generations of one family of gurus, teaching the dance exactly as it was handed down. Classes in Bangalore and London.
        </p>
        <div className="hero__ctas hero__fade">
          <a href="#classes" className="btn btn--light">Join a class <Arrow /></a>
          <a href="#productions" className="btn btn--ghost-light">Our productions</a>
        </div>
        <div className="hero__meta hero__fade">
          <div><b>78</b><span>Years of teaching</span></div>
          <div><b>4</b><span>Generations</span></div>
          <div><b>10+</b><span>Productions</span></div>
        </div>
      </div>
      <div className="hero__reel hero__fade">
        <p className="hero__caption">{slides[shown].cap}</p>
        <div className="hero__thumbs">
          {slides.map((sl, i) => (
            <button key={i} aria-label={`Show ${sl.cap}`} className={i === shown ? "on" : ""} onClick={() => go(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/_next/image?url=${encodeURIComponent(sl.src)}&w=256&q=75`} alt="" />
              <i key={i === shown ? `p${shown}` : "x"} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
