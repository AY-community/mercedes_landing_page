
import type { RefObject, ReactNode } from "react";

interface Slide {
  eyebrow:  string;
  title:    string;
  desc:     string;
  img:      string;
  textSide: "left" | "right";
}

interface TapeSectionProps {
  vsectionRef:      RefObject<HTMLElement | null>;
  tapeTopRef:       RefObject<HTMLDivElement | null>;
  tapeBotRef:       RefObject<HTMLDivElement | null>;
  slideTextRefs:    RefObject<(HTMLDivElement | null)[]>;
  slideImgRefs:     RefObject<(HTMLDivElement | null)[]>;
  slideEyebrowRefs: RefObject<(HTMLParagraphElement | null)[]>;
  slideTitleRefs:   RefObject<(HTMLHeadingElement | null)[]>;
  slideDescRefs:    RefObject<(HTMLParagraphElement | null)[]>;
  slides:           Slide[];
  makeTapeItems:    (word: string) => ReactNode;
}

export default function TapeSectionUI({
  vsectionRef,
  tapeTopRef,
  tapeBotRef,
  slideTextRefs,
  slideImgRefs,
  slideEyebrowRefs,
  slideTitleRefs,
  slideDescRefs,
  slides,
  makeTapeItems,
}: TapeSectionProps) {
  return (
    <section ref={vsectionRef} className="tape-section" aria-label="Our Story">
      <div className="tape-sticky">

        <div ref={tapeTopRef} className="tape tape--top" aria-hidden="true">
          <div className="tape-track tape-track--fwd">
            {makeTapeItems("PRECISION")}
            {makeTapeItems("PRECISION")}
          </div>
        </div>

        <div className="tape-slides">
          {slides.map((slide, i) => (
            <div key={i} className="tape-slide">

              {/* LEFT PANEL */}
              <div
                ref={el => {
                  if (slide.textSide === "left") slideTextRefs.current![i] = el;
                  else slideImgRefs.current![i] = el;
                }}
                className="tape-panel tape-panel--left"
              >
                {slide.textSide === "left" ? (
                  <div className="tape-content__left">
                    <p
                      ref={el => { slideEyebrowRefs.current![i] = el; }}
                      className="tape-content__eyebrow"
                    >
                      {slide.eyebrow}
                    </p>
                    <h2
                      ref={el => { slideTitleRefs.current![i] = el; }}
                      className="tape-content__title"
                    >
                      {slide.title.split("\n").map((line, j) => (
                        <span key={j}>{line}<br /></span>
                      ))}
                    </h2>
                    <p
                      ref={el => { slideDescRefs.current![i] = el; }}
                      className="tape-content__desc"
                    />
                  </div>
                ) : (
                  <div className="tape-content__photo-wrap">
                    <div className="tape-content__photo">
                      <img
                        src={slide.img}
                        alt={slide.title.replace("\n", " ")}
                        className="tape-content__photo-img--cover"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT PANEL */}
              <div
                ref={el => {
                  if (slide.textSide === "left") slideImgRefs.current![i] = el;
                  else slideTextRefs.current![i] = el;
                }}
                className="tape-panel tape-panel--right"
              >
                {slide.textSide === "left" ? (
                  <div className="tape-content__photo-wrap">
                    <div className="tape-content__photo">
                      <img
                        src={slide.img}
                        alt={slide.title.replace("\n", " ")}
                        className="tape-content__photo-img--cover"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="tape-content__left tape-content__left--right-aligned">
                    <p
                      ref={el => { slideEyebrowRefs.current![i] = el; }}
                      className="tape-content__eyebrow"
                    >
                      {slide.eyebrow}
                    </p>
                    <h2
                      ref={el => { slideTitleRefs.current![i] = el; }}
                      className="tape-content__title"
                    >
                      {slide.title.split("\n").map((line, j) => (
                        <span key={j}>{line}<br /></span>
                      ))}
                    </h2>
                    <p
                      ref={el => { slideDescRefs.current![i] = el; }}
                      className="tape-content__desc"
                    />
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        <div ref={tapeBotRef} className="tape tape--bottom" aria-hidden="true">
          <div className="tape-track tape-track--rev">
            {makeTapeItems("PRECISION")}
            {makeTapeItems("PRECISION")}
          </div>
        </div>

      </div>
    </section>
  );
}