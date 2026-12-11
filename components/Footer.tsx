import { nav, social } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <a href="#top" aria-label="Back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="footer__logo" src="/img/logo-light.png" alt="Academy of Bharata Natyam" width={2560} height={640} />
      </a>
      <nav className="footer__links" aria-label="Footer">
        {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
      </nav>
      <div className="footer__bottom">
        <span>© 2026 Academy of Bharata Natyam. Established 1948.</span>
        <div className="footer__social">
          {social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
        </div>
      </div>
    </footer>
  );
}
