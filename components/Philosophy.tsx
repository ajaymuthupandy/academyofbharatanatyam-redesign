"use client";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const deck = [
  { src: "/img/gurus-frame.webp", cap: "T.K. Narayan, Guru Muthukumara Pillai & Jayalakshmi Narayan", r: -7 },
  { src: "/img/tkn-guru.webp", cap: "At the gurukulam, 1946", r: 4 },
  { src: "/img/jayalakshmi-1961.webp", cap: "Nattuvangam on tour, 1961", r: -2 },
];

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".deck__card");
    cards.forEach((c, i) => gsap.set(c, { rotate: deck[i].r }));
    gsap.from(cards, {
      rotateY: 180, y: 80, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.18,
      scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
    });
    gsap.from(".philo__text > *", { y: 34, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1,
      scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.utils.toArray<HTMLElement>(".stats b").forEach((b) => {
      const end = Number(b.dataset.n);
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => { b.textContent = Math.round(o.v) + (b.dataset.s ?? ""); },
        scrollTrigger: { trigger: b, start: "top 90%", once: true } });
    });
  }, { scope: root });
  return (
    <section ref={root} id="philosophy" className="frame dark philo">
      <div className="philo__text">
        <h2 className="title">Orthodoxy, precision <em>and purity</em></h2>
        <p className="lede">
          The Pandanallur style of the Tanjore brothers, from adavu to jathiswaram, padavarnam and thillana, taught and choreographed without dilution.
        </p>
        <p className="philo__quote">“There is no knowledge, no craft, no learning, no art that is not found in Natya.” — Natya Shastra 1.117</p>
        <div className="stats">
          <div><b data-n="1948">1948</b><span>Founded</span></div>
          <div><b data-n="4">4</b><span>Generations</span></div>
          <div><b data-n="66" data-s="+">66+</b><span>Years on stage</span></div>
          <div><b data-n="2">2</b><span>Schools</span></div>
        </div>
        <div><a className="btn btn--light" href="https://youtu.be/bRCVjgPcQf4" target="_blank" rel="noopener noreferrer">Watch “Gange Mam Pahi”</a></div>
      </div>
      <div className="deck">
        {deck.map((d) => (
          <figure key={d.src} className="deck__card" style={{ margin: 0 }}>
            <Image src={d.src} alt={d.cap} fill quality={88} sizes="(max-width: 1023px) 100vw, 64vw" />
            <figcaption>{d.cap}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
