"use client";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const tiles = [
  ["8+", "Children's age"], ["Any age", "Adults, basic fitness"], ["2× a week", "One hour each"],
  ["May", "Fresh admissions"], ["June", "Classes begin"], ["Saree", "Practice saree or salwar"],
];
const faqs = [
  ["Can a 5-year-old join?", "We recommend starting at 7½ to 8 years."],
  ["When do students perform on stage?", "A regular student learns the full Margam in about five years and is then ready to perform."],
  ["Do you send students for exams?", "We teach the traditional Margam. Graduates can go on to an MPA or MFA in Bharata Natyam, and the Academy gives a certification letter when needed."],
];

export default function Classes() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".classes__img", { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "power4.inOut",
      scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.from(".tile", { rotateX: -90, opacity: 0, transformOrigin: "50% 0%", duration: 0.8, stagger: 0.07, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
  }, { scope: root });
  return (
    <section ref={root} id="classes" className="frame sand classes">
      <div className="classes__img">
        <Image src="/img/class-hall-dance.webp" alt="Students in the dance hall at the Academy" fill quality={88} sizes="(max-width: 1023px) 110vw, 60vw" />
        <span className="tag">Children in the evening, adults in the morning</span>
      </div>
      <div className="classes__right">
        <h2 className="title">Dance <em>classes</em></h2>
        <div className="tiles" style={{ perspective: 900 }}>
          {tiles.map(([b, s]) => (<div className="tile" key={s}><b>{b}</b><span>{s}</span></div>))}
        </div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
        <div><a className="btn" href="https://wa.me/919986032164" target="_blank" rel="noopener noreferrer">Ask about admissions</a></div>
      </div>
    </section>
  );
}
