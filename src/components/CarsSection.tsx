import type { RefObject } from "react";
import MercedesLogoPNG from "../assets/mercedes2.png";
import FooterBG        from "../assets/footer.webp";

interface CarCard {
  img:     string;
  heading: string;
  sub:     string;
  accent:  string;
}

interface CarsSectionProps {
  carsSectionRef:      RefObject<HTMLElement | null>;
  carsLeftRef:         RefObject<HTMLDivElement | null>;
  carsRightRef:        RefObject<HTMLDivElement | null>;
  carsCardRefs:        RefObject<(HTMLDivElement | null)[]>;
  carsHeadingRefs:     RefObject<(HTMLHeadingElement | null)[]>;
  carsFifthRef:        RefObject<HTMLDivElement | null>;
  carsFifthStarRef:    RefObject<HTMLImageElement | null>;
  carsProgressFillRef: RefObject<HTMLDivElement | null>;
  carsIndicatorRefs:   RefObject<(HTMLDivElement | null)[]>;
  cards:               CarCard[];
}

export default function CarsSectionUI({
  carsSectionRef,
  carsLeftRef,
  carsRightRef,
  carsCardRefs,
  carsHeadingRefs,
  carsFifthRef,
  carsFifthStarRef,
  carsProgressFillRef,
  carsIndicatorRefs,
  cards,
}: CarsSectionProps) {
  return (
    <section ref={carsSectionRef} className="cars-section" aria-label="Our Cars">

      <div ref={carsLeftRef} className="cars-left">

        {/* 5th layer revealed as cards peel away */}
        <div
          ref={carsFifthRef}
          className="cars-fifth"
          aria-hidden="true"
          style={{ backgroundImage: `url(${FooterBG})` }}
        >
          <img
            ref={carsFifthStarRef}
            src={MercedesLogoPNG}
            alt=""
            className="cars-fifth__star"
          />
          <div className="cars-fifth__strip">
            <span className="cars-fifth__strip-index">05</span>
          </div>
        </div>

        {cards.map((card, i) => (
          <div
            key={i}
            ref={el => { carsCardRefs.current![i] = el; }}
            className="cars-card"
            style={{ zIndex: cards.length - i }}
          >
            <img src={card.img} alt={card.heading} className="cars-card__img" />
            <div
              className="cars-card__strip"
              style={{ "--accent": card.accent } as React.CSSProperties}
            >
              <span className="cars-card__index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="cars-card__text">
                <span className="cars-card__sub">{card.sub}</span>
                <h3
                  ref={el => { carsHeadingRefs.current![i] = el; }}
                  className="cars-card__heading"
                  style={{ opacity: 0, transform: "translateY(18px)", filter: "blur(6px)" }}
                >
                  {card.heading}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div ref={carsRightRef} className="cars-right">
        <p className="cars-right__label">Explore</p>
        <div className="cars-right__progress-track">
          <div ref={carsProgressFillRef} className="cars-right__progress-fill" />
        </div>
        <h2 className="cars-right__title">Our<br />Vehicles</h2>
        <div className="cars-right__dots">
          {cards.map((_, i) => (
            <div
              key={i}
              ref={el => { carsIndicatorRefs.current![i] = el; }}
              className="cars-right__dot"
            />
          ))}
        </div>
        <span className="cars-right__count">{cards.length} models</span>
      </div>

    </section>
  );
}