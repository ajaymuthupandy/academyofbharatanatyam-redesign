"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { productions } from "@/lib/data";

export default function Productions() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const busy = useRef(false);
  useGSAP(() => {
    gsap.from(".prod__list li", { x: -30, opacity: 0, duration: 0.7, stagger: 0.05, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.from(card.current, { rotateY: 70, opacity: 0, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
  }, { scope: root });
  const pick = (i: number) => {
    if (i === on || busy.current || !card.current) return;
    busy.current = true;
    const dir = i > on ? 1 : -1;
    gsap.to(card.current, { rotateY: 90 * dir, duration: 0.32, ease: "power2.in", onComplete: () => {
      setOn(i);
      gsap.fromTo(card.current, { rotateY: -90 * dir }, { rotateY: 0, duration: 0.55, ease: "power3.out", onComplete: () => { busy.current = false; } });
    } });
  };
  const p = productions[on];
  return (
    <section ref={root} id="productions" className="frame prod">
      <div className="prod__left">
        <h2 className="title">Productions</h2>
        <ul className="prod__list">
          {productions.map((x, i) => (
            <li key={x.name}>
              <button className={i === on ? "on" : ""} onMouseEnter={() => pick(i)} onClick={() => pick(i)}>
                <span>{x.name}</span><span>{x.year}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="prod__view">
        <div ref={card} className="prod__card">
          {productions.map((x, i) => (
            <Image key={x.name} src={`/img/${x.img}.webp`} alt={x.name} fill quality={88}
              sizes="(max-width: 1023px) 270vw, 130vw" style={{ opacity: i === on ? 1 : 0 }} />
          ))}
          <div className="prod__info">
            <div><h3>{p.name}</h3><p>{p.year}</p></div>
            <div className="prod__links">
              {p.yt && (
                <a className="btn btn--light" href={`https://www.youtube.com/watch?v=${p.yt}`} target="_blank" rel="noopener noreferrer">Watch</a>
              )}
              <a className="btn btn--ghost-light" href="https://www.youtube.com/@maithreyikeshavanbarve127" target="_blank" rel="noopener noreferrer">All on YouTube</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
