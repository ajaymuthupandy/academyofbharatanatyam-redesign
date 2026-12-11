"use client";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Arrow = () => (<svg viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>);

const places = [
  {
    city: "Bangalore",
    lines: ["“Rhythm”, 1149 Nehru Road", "BEML Layout 3rd Stage, Rajarajeshwari Nagar", "Bangalore 560098"],
    phones: ["+91 99860 32164", "+91 96061 42946"],
    email: "academyofbharatanatyam1948@gmail.com",
    map: "https://www.google.com/maps/search/?api=1&query=1149+Nehru+Road+BEML+Layout+3rd+Stage+Rajarajeshwari+Nagar+Bangalore+560098",
  },
  {
    city: "London",
    lines: ["287 Bromyard House", "Bromyard Avenue, Acton", "London W3 7BS"],
    phones: ["+44 7733 791756"],
    email: "mathangikesh@gmail.com",
    map: "https://www.google.com/maps/search/?api=1&query=Bromyard+House+Bromyard+Avenue+Acton+London+W3+7BS",
  },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".visit__photo img", { scale: 1.18, duration: 1.6, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
    gsap.from(".place-row", { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
  }, { scope: root });
  return (
    <section ref={root} id="contact" className="frame frame--last visit">
      <div className="visit__photo">
        <Image src="/img/class-hall-dance.webp" alt="Students in the dance hall at the Academy, Bangalore" fill quality={88}
          sizes="(max-width: 1023px) 160vw, 60vw" />
        <div className="visit__copy">
          <h2 className="title">Visit <em>the academy</em></h2>
          <p>Admission calls: 11:30am–1:00pm or 8:30–9:30pm IST</p>
          <div className="visit__ctas">
            <a className="btn btn--light" href="https://wa.me/919986032164" target="_blank" rel="noopener noreferrer">WhatsApp us <Arrow /></a>
            <a className="btn btn--ghost-light" href="mailto:academyofbharatanatyam1948@gmail.com">Email</a>
          </div>
        </div>
      </div>
      <div className="visit__places">
        {places.map((p) => (
          <article key={p.city} className="place-row">
            <h3>{p.city}</h3>
            <div className="place-row__info">
              <p>{p.lines.join(", ")}</p>
              <p>{p.phones.map((ph, i) => (<span key={ph}>{i > 0 && " or "}<a href={`tel:${ph.replace(/\s/g, "")}`}>{ph}</a></span>))}</p>
              <p><a href={`mailto:${p.email}`}>{p.email}</a></p>
              <a className="place-row__dir" href={p.map} target="_blank" rel="noopener noreferrer">Get directions <Arrow /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
