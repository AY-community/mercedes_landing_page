import { RefObject } from "react";
import FooterBG from "../assets/footer.webp";

interface SiteFooterProps {
  footerRef:   RefObject<HTMLElement>;
  wordmarkRef: RefObject<HTMLHeadingElement>;
  taglineRef:  RefObject<HTMLParagraphElement>;
  ruleRef:     RefObject<HTMLDivElement>;
  yearRef:     RefObject<HTMLSpanElement>;
}

export default function SiteFooter({
  footerRef,
  wordmarkRef,
  taglineRef,
  ruleRef,
  yearRef,
}: SiteFooterProps) {
  return (
    <footer
      ref={footerRef}
      className="site-footer"
      aria-label="Site footer"
      style={{
        backgroundImage:    `url(${FooterBG})`,
        backgroundSize:     "100vw 200vh",
        backgroundPosition: "left bottom",
      }}
    >
      <div className="footer-grid"    aria-hidden="true" />
      <div className="footer-scanline" aria-hidden="true" />

      <div className="footer-top-wordmark">
        <div className="footer-wordmark-wrap">
          <h2 ref={wordmarkRef} className="footer-wordmark">
            Mercedes·Benz
          </h2>
        </div>
      </div>

      <div className="footer-center">
        <div ref={ruleRef} className="footer-rule" aria-hidden="true" />
        <span ref={yearRef} className="footer-year">Est. 1926</span>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2026 Mercedes-Benz AG</p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Legal</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}