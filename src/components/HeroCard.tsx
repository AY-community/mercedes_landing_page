import type { RefObject } from "react";

interface Caption {
  id:        number;
  fromFrame: number;
  toFrame:   number;
  label:     string;
  body:      string;
  position:  Record<string, string | undefined>;
  align:     "left" | "right";
}

interface HeroCardProps {
  cardRef:     RefObject<HTMLDivElement | null>;
  canvasRef:   RefObject<HTMLCanvasElement | null>;
  headlineRef: RefObject<HTMLHeadingElement | null>;
  subRef:      RefObject<HTMLDivElement | null>;
  captionRefs: RefObject<(HTMLDivElement | null)[]>;
  captions:    Caption[];
  line1:       string;
  line2:       string;
  subCopy:     string;
}

export default function HeroCard({
  cardRef,
  canvasRef,
  headlineRef,
  subRef,
  captionRefs,
  captions,
  line1,
  line2,
  subCopy,
}: HeroCardProps) {
  return (
    <>
      <div ref={cardRef} className="hero-card">
        <canvas ref={canvasRef} className="hero-canvas" />

        {captions.map((cap, i) => (
          <div
            key={cap.id}
            ref={el => { captionRefs.current![i] = el; }}
            className="frame-caption"
            style={{
              position:  "absolute",
              opacity:   0,
              textAlign: cap.align,
              zIndex:    4,
              maxWidth:  "260px",
              ...cap.position,
            }}
          >
            <span className="frame-caption__label">{cap.label}</span>
            <p className="frame-caption__body">
              {cap.body.split("\n").map((line, j) => (
                <span key={j}>{line}<br /></span>
              ))}
            </p>
          </div>
        ))}

        <div className="hero-copy">
          <h1 ref={headlineRef} className="hero-headline">
            {line1}<br />{line2}
          </h1>
        </div>
      </div>

      <div ref={subRef} className="hero-sub" aria-label="Tagline">
        <p>{subCopy}</p>
      </div>
    </>
  );
}