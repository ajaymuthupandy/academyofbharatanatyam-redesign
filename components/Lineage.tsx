"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { gurus } from "@/lib/data";

export default function Lineage() {
  const root = useRef<HTMLElement>(null);
  const [flipped, setFlipped] = useState<number | null>(null);
  useGSAP(() => {
    gsap.from(".flip__inner", {
      rotateY: -100, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
    });
    gsap.from(".lineage .head > *", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
  }, { scope: root });
  return (
    <section ref={root} id="lineage" className="frame lineage">
      <div className="head">
        <h2 className="title">The guru–shishya <em>lineage</em></h2>
        <p className="lede">From T.K. Narayan&apos;s gurukulam training in the 1940s to his granddaughters teaching today. Hover or tap a card to read more.</p>
      </div>
      <div className="flips">
        {gurus.map((g, i) => (
          <div key={g.name} className={`flip ${flipped === i ? "is-flipped" : ""}`}
               onClick={() => setFlipped(flipped === i ? null : i)}>
            <div className="flip__inner">
              <div className="flip__face flip__front">
                <Image src={g.img} alt={g.name} fill quality={88} sizes="(max-width: 640px) 170vw, (max-width: 1023px) 100vw, 75vw"
                  style={{ objectPosition: g.pos }} />
                <div className="flip__label"><h3>{g.name}</h3><p>{g.role}</p></div>
              </div>
              <div className="flip__face flip__back">
                <h3>{g.name}</h3>
                <ul>{g.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="mark" src="/img/nataraja.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
