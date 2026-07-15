import type { RefObject } from "react";
import MercedesLogoPNG from "../assets/mercedes2.png";

const ArrowDiagonal = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M1 13L13 1M13 1H4M13 1V10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface NavbarProps {
  navRef:    RefObject<HTMLElement | null>;
  brandName: string;
  ctaLabel:  string;
  ctaHref:   string;
}

export default function Navbar({ navRef, brandName, ctaLabel, ctaHref }: NavbarProps) {
  return (
    <nav ref={navRef} className="navbar" role="navigation" aria-label="Main navigation">
      <button className="nav-menu-btn" aria-label="Open menu">
        <span />
        <span />
      </button>
      <a href="/" className="nav-logo" aria-label={`${brandName} home`}>
        <img src={MercedesLogoPNG} alt={`${brandName} logo`} className="nav-logo-img" />
        <span className="nav-brand-name">{brandName}</span>
      </a>
      <a href={ctaHref} className="nav-cta" aria-label={`${ctaLabel} relations`}>
        {ctaLabel}&nbsp;<ArrowDiagonal />
      </a>
    </nav>
  );
}