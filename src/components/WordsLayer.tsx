import type { RefObject } from "react";

interface WordsLayerProps {
  invertRef:        RefObject<HTMLDivElement | null>;
  glowRef:          RefObject<HTMLDivElement | null>;
  singleStackRef:   RefObject<HTMLDivElement | null>;
  speedSingleRef:   RefObject<HTMLDivElement | null>;
  elegantSingleRef: RefObject<HTMLDivElement | null>;
  luxurySingleRef:  RefObject<HTMLDivElement | null>;
  speedLetters:     RefObject<(HTMLSpanElement | null)[]>;
  luxuryLetters:    RefObject<(HTMLSpanElement | null)[]>;
  speedMarqRef:     RefObject<HTMLDivElement | null>;
  elegantMarqRef:   RefObject<HTMLDivElement | null>;
  luxuryMarqRef:    RefObject<HTMLDivElement | null>;
  speedTrackRef:    RefObject<HTMLDivElement | null>;
  elegantTrackRef:  RefObject<HTMLDivElement | null>;
  luxuryTrackRef:   RefObject<HTMLDivElement | null>;
  makeTrack:        (word: string) => string;
}

export default function WordsLayer({
  invertRef,
  glowRef,
  singleStackRef,
  speedSingleRef,
  elegantSingleRef,
  luxurySingleRef,
  speedLetters,
  luxuryLetters,
  speedMarqRef,
  elegantMarqRef,
  luxuryMarqRef,
  speedTrackRef,
  elegantTrackRef,
  luxuryTrackRef,
  makeTrack,
}: WordsLayerProps) {
  return (
    <>
      <div ref={invertRef} className="hero-invert" />

      <div ref={singleStackRef} className="bg-words-stack" aria-hidden="true">
        <div ref={speedSingleRef} className="bg-word--single">
          {"SPEED".split("").map((ch, i) => (
            <span
              key={i}
              ref={el => { speedLetters.current![i] = el; }}
              className="bg-word__letter"
            >
              {ch}
            </span>
          ))}
        </div>
        <div ref={elegantSingleRef} className="bg-word--single">ELEGANT</div>
        <div ref={luxurySingleRef} className="bg-word--single">
          {"LUXURY".split("").map((ch, i) => (
            <span
              key={i}
              ref={el => { luxuryLetters.current![i] = el; }}
              className="bg-word__letter"
            >
              {ch}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-marquee-stack" aria-hidden="true">
        <div ref={speedMarqRef} className="bg-marquee-row">
          <div
            ref={speedTrackRef}
            className="bg-marquee-track"
            style={{ animationDuration: "22s", animationDirection: "normal" }}
          >
            <span className="bg-marquee-inner">{makeTrack("SPEED")}</span>
            <span className="bg-marquee-inner">{makeTrack("SPEED")}</span>
          </div>
        </div>
        <div ref={elegantMarqRef} className="bg-marquee-row">
          <div
            ref={elegantTrackRef}
            className="bg-marquee-track"
            style={{ animationDuration: "28s", animationDirection: "reverse" }}
          >
            <span className="bg-marquee-inner">{makeTrack("ELEGANT")}</span>
            <span className="bg-marquee-inner">{makeTrack("ELEGANT")}</span>
          </div>
        </div>
        <div ref={luxuryMarqRef} className="bg-marquee-row">
          <div
            ref={luxuryTrackRef}
            className="bg-marquee-track"
            style={{ animationDuration: "20s", animationDirection: "normal" }}
          >
            <span className="bg-marquee-inner">{makeTrack("LUXURY")}</span>
            <span className="bg-marquee-inner">{makeTrack("LUXURY")}</span>
          </div>
        </div>
      </div>

      <div ref={glowRef} className="hero-glow" />
    </>
  );
}