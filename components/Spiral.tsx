"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gallery } from "@/lib/data";

const STEP = 34; // degrees between images
export default function Spiral() {
  const root = useRef<HTMLElement>(null);
  const helix = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState(false);
  const [idx, setIdx] = useState(0);
  const [current, setCurrent] = useState(0);
  const st = useRef({ scroll: 0, drag: 0, target: 0, rot: 0, r: 440, rise: 30 });

  useEffect(() => {
    const el = helix.current!;
    const stage = el.parentElement as HTMLElement;
    const items = Array.from(el.children) as HTMLElement[];
    const max = (items.length - 1) * STEP;
    const s = st.current;
    const size = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      const narrow = w < 640;
      s.r = narrow ? w * 0.4 : Math.min(w * 0.38, 440);
      const iw = narrow ? w * 0.5 : Math.min(Math.max(w * 0.3, 160), 320);
      // keep the visible coil (6 turns of STEP either side) inside the stage height
      s.rise = Math.max(8, Math.min(56, (h - iw * 0.68 * 1.2) / 14));
      el.style.setProperty("--w", `${iw}px`);
      el.style.setProperty("--h", `${iw * 0.68}px`);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(stage);

    const trig = ScrollTrigger.create({
      trigger: root.current, start: "top bottom", end: "bottom top",
      onUpdate: (self) => { s.scroll = gsap.utils.clamp(0, 1, (self.progress - 0.12) / 0.7) * max; },
    });
    let raf = 0;
    const loop = () => {
      s.target = Math.max(0, Math.min(max, s.scroll + s.drag));
      s.rot += (s.target - s.rot) * 0.12;
      const k = s.rot / STEP;
      el.style.transform = `translate3d(0, ${(-k * s.rise).toFixed(2)}px, 0) rotateY(${(-s.rot).toFixed(2)}deg)`;
      for (let i = 0; i < items.length; i++) {
        const a = ((i * STEP - s.rot) * Math.PI) / 180;
        const c = Math.cos(a);
        const d = Math.abs(i - k);
        const vis = d > 6 ? 0 : d > 5 ? 0.5 : 1;
        items[i].style.opacity = String((c > 0 ? 0.35 + 0.65 * c : 0.28 + 0.07 * c) * vis);
        items[i].style.filter = c > 0.95 ? "none" : `brightness(${(0.4 + 0.55 * Math.max(0, c)).toFixed(2)})`;
      }
      const ci = Math.round(k);
      setCurrent((p) => (p === ci ? p : ci));
      raf = requestAnimationFrame(loop);
    };
    items.forEach((it, i) => { it.style.transform = `translateY(${i * s.rise}px) rotateY(${i * STEP}deg) translateZ(${s.r}px)`; });
    const place = () => items.forEach((it, i) => { it.style.transform = `translateY(${i * s.rise}px) rotateY(${i * STEP}deg) translateZ(${s.r}px)`; });
    const ro2 = new ResizeObserver(place); ro2.observe(stage);

    // gentle entrance + loop only while visible
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); });
    io.observe(stage);

    // drag to spin
    let down = false, sx = 0, sd = 0, moved = 0;
    const pd = (e: PointerEvent) => { down = true; sx = e.clientX; sd = s.drag; moved = 0; };
    const pm = (e: PointerEvent) => { if (!down) return; moved = Math.abs(e.clientX - sx); s.drag = sd - (e.clientX - sx) * 0.35; };
    const pu = () => { down = false; };
    const click = (e: MouseEvent) => {
      if (moved > 6) return;
      const t = (e.target as HTMLElement).closest(".helix__item") as HTMLElement | null;
      if (t) { setIdx(Number(t.dataset.i)); setBox(true); }
    };
    stage.addEventListener("pointerdown", pd);
    window.addEventListener("pointermove", pm);
    window.addEventListener("pointerup", pu);
    stage.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(raf); trig.kill(); ro.disconnect(); ro2.disconnect(); io.disconnect();
      stage.removeEventListener("pointerdown", pd); window.removeEventListener("pointermove", pm);
      window.removeEventListener("pointerup", pu); stage.removeEventListener("click", click);
    };
  }, []);

  useEffect(() => {
    if (!box) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBox(false);
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % gallery.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); lenis?.start(); };
  }, [box]);

  return (
    <section ref={root} id="gallery" className="frame dark spiral">
      <div className="spiral__text">
        <div className="spiral__top">
          <h2 className="title">Moments <em>on stage</em></h2>
          <p className="lede">Margams, solo recitals and full ensemble productions by the Academy&apos;s disciples.</p>
        </div>
        <div className="thumbs" role="list">
          {gallery.map((src, i) => (
            <button key={src} role="listitem" className={`thumb ${i === current ? "on" : ""}`} aria-label={`Turn to photo ${i + 1}`}
              onClick={() => { const s = st.current; s.drag = i * STEP - s.scroll; }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/_next/image?url=${encodeURIComponent(src)}&w=256&q=75`} alt="" loading="eager" />
            </button>
          ))}
        </div>
        <div className="spiral__foot">
        <div className="spiral__count">{String(Math.min(Math.max(current, 0), gallery.length - 1) + 1).padStart(2, "0")}<small> / {gallery.length}</small></div>
        <p className="spiral__hint"><i />Scroll or drag to turn, tap to open</p>
        </div>
      </div>
      <div className="spiral__stage">
        <div className="spiral__glow" />
        <div className="spiral__tilt"><div ref={helix} className="helix">
          {gallery.map((src, i) => (
            <button key={src} className="helix__item" data-i={i} aria-label={`Open photo ${i + 1}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/_next/image?url=${encodeURIComponent(src)}&w=828&q=75`} alt="" loading="eager" decoding="async" draggable={false} />
            </button>
          ))}
        </div></div>
      </div>
      {box && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setBox(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/_next/image?url=${encodeURIComponent(gallery[idx])}&w=2048&q=88`} alt={`Performance photo ${idx + 1}`} />
          <button className="lightbox__btn lightbox__close" aria-label="Close" onClick={() => setBox(false)}>×</button>
          <button className="lightbox__btn lightbox__prev" aria-label="Previous" onClick={() => setIdx((idx - 1 + gallery.length) % gallery.length)}>‹</button>
          <button className="lightbox__btn lightbox__next" aria-label="Next" onClick={() => setIdx((idx + 1) % gallery.length)}>›</button>
        </div>
      )}
    </section>
  );
}
