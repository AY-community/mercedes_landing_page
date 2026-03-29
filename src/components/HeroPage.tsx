import { useRef, useEffect, useState, useCallback, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MercedesLogoPNG from "../assets/mercedes2.png";
import "../App.css";

import {
  FRAME_COUNT, CANVAS_SCROLL, EXPAND_PX, SHRINK_PX, WORDS_PX,
  INVERT_PX, MARQUEE_PX, REPEAT, FADE_FRAMES,
  TAPE_TOTAL, T_TAPES_END, T_S1_END, T_TR1_END,
  T_S2_END, T_TR2_END, T_S3_END,
  CARS_ORIG_PX, CARS_FIFTH_PX, CARS_TOTAL,
  CAPTIONS, SLIDES, CAR_CARDS,
  getFrameSrc,
} from "../constants/hero";

import { HeroContext }   from "../context/HeroContext";
import LoadingOverlay    from "./LoadingOverlay";
import Navbar            from "./Navbar";
import WordsLayer        from "./WordsLayer";
import HeroCard          from "./HeroCard";
import TapeSectionUI     from "./TapeSection";
import CarsSectionUI     from "./CarsSection";
import SiteFooter        from "./SiteFooter";

gsap.registerPlugin(ScrollTrigger);

interface HeroPageProps {
  line1:   string;
  line2:   string;
  subCopy: string;
}

export default function HeroPage({ line1, line2, subCopy }: HeroPageProps) {

  // ── refs ─────────────────────────────────────────────────────
  const sectionRef  = useRef<HTMLElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const cardRef     = useRef<HTMLDivElement>(null);
  const glowRef     = useRef<HTMLDivElement>(null);
  const invertRef   = useRef<HTMLDivElement>(null);
  const navRef      = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef      = useRef<HTMLDivElement>(null);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const singleStackRef   = useRef<HTMLDivElement>(null);
  const speedSingleRef   = useRef<HTMLDivElement>(null);
  const elegantSingleRef = useRef<HTMLDivElement>(null);
  const luxurySingleRef  = useRef<HTMLDivElement>(null);
  const speedLetters     = useRef<(HTMLSpanElement | null)[]>([]);
  const luxuryLetters    = useRef<(HTMLSpanElement | null)[]>([]);

  const speedTrackRef   = useRef<HTMLDivElement>(null);
  const elegantTrackRef = useRef<HTMLDivElement>(null);
  const luxuryTrackRef  = useRef<HTMLDivElement>(null);
  const speedMarqRef    = useRef<HTMLDivElement>(null);
  const elegantMarqRef  = useRef<HTMLDivElement>(null);
  const luxuryMarqRef   = useRef<HTMLDivElement>(null);

  const vsectionRef = useRef<HTMLElement>(null);
  const tapeTopRef  = useRef<HTMLDivElement>(null);
  const tapeBotRef  = useRef<HTMLDivElement>(null);

  const slideTextRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const slideImgRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const slideEyebrowRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const slideTitleRefs   = useRef<(HTMLHeadingElement | null)[]>([]);
  const slideDescRefs    = useRef<(HTMLParagraphElement | null)[]>([]);

  const carsSectionRef      = useRef<HTMLElement>(null);
  const carsLeftRef         = useRef<HTMLDivElement>(null);
  const carsRightRef        = useRef<HTMLDivElement>(null);
  const carsCardRefs        = useRef<(HTMLDivElement | null)[]>([]);
  const carsHeadingRefs     = useRef<(HTMLHeadingElement | null)[]>([]);
  const carsFifthRef        = useRef<HTMLDivElement>(null);
  const carsFifthStarRef    = useRef<HTMLImageElement>(null);
  const carsProgressFillRef = useRef<HTMLDivElement>(null);
  const carsIndicatorRefs   = useRef<(HTMLDivElement | null)[]>([]);

  const footerRef         = useRef<HTMLElement>(null);
  const footerWordmarkRef = useRef<HTMLHeadingElement>(null);
  const footerTaglineRef  = useRef<HTMLParagraphElement>(null);
  const footerRuleRef     = useRef<HTMLDivElement>(null);
  const footerYearRef     = useRef<HTMLSpanElement>(null);

  const framesRef        = useRef<ImageBitmap[]>([]);
  const progressRef      = useRef(0);
  const renderStateRef   = useRef({ rw: 0, rh: 0, ox: 0, oy: 0, currentIndex: -1 });
  const rafIdRef         = useRef<number>(0);
  const marqueeOffsetRef = useRef({ speed: 0, elegant: 0, luxury: 0 });

  // ── state ────────────────────────────────────────────────────
  const [loadProgress, setLoadProgress] = useState(0);
  const [ready, setReady]               = useState(false);
  const [unveiled, setUnveiled]         = useState(false);

  // ── helpers ──────────────────────────────────────────────────
  const makeTrack = (word: string) =>
    Array(REPEAT).fill(word).join("  ·  ") + "  ·  ";

  const TAPE_REPEAT = 12;
  const makeTapeItems = (word: string): ReactNode =>
    Array(TAPE_REPEAT).fill(null).map((_, i) => (
      <span key={i} className="tape-item">
        <img src={MercedesLogoPNG} alt="" className="tape-logo" />
        <span className="tape-word">{word}</span>
      </span>
    ));

  // ── fitWords ─────────────────────────────────────────────────
  const fitWords = useCallback(() => {
    const el = elegantSingleRef.current;
    if (!el) return;
    el.style.fontSize = "10px";
    let lo = 10, hi = window.innerWidth * 2;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      el.style.fontSize = `${mid}px`;
      if (el.scrollWidth <= window.innerWidth) lo = mid; else hi = mid;
    }
    const maxByHeight = (window.innerHeight * 0.9) / 3;
    const finalPx = `${Math.min(lo, maxByHeight)}px`;
    el.style.fontSize = finalPx;
    if (speedSingleRef.current)  speedSingleRef.current.style.fontSize  = finalPx;
    if (luxurySingleRef.current) luxurySingleRef.current.style.fontSize = finalPx;
    if (speedMarqRef.current)    speedMarqRef.current.style.fontSize    = finalPx;
    if (elegantMarqRef.current)  elegantMarqRef.current.style.fontSize  = finalPx;
    if (luxuryMarqRef.current)   luxuryMarqRef.current.style.fontSize   = finalPx;
  }, []);

  // ── calcMarqueeOffsets ───────────────────────────────────────
  const calcMarqueeOffsets = useCallback(() => {
    const rows = [
      { trackRef: speedTrackRef,   key: "speed"   },
      { trackRef: elegantTrackRef, key: "elegant" },
      { trackRef: luxuryTrackRef,  key: "luxury"  },
    ] as const;
    rows.forEach(({ trackRef, key }) => {
      const track = trackRef.current;
      if (!track) return;
      const halfCopy = track.scrollWidth / 2;
      marqueeOffsetRef.current[key] = window.innerWidth / 2 - halfCopy / 2;
    });
  }, []);

  // ── handleResize ─────────────────────────────────────────────
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    const img    = framesRef.current[0];
    if (!canvas || !img) return;
    const sw = window.innerWidth, sh = window.innerHeight;
    if (canvas.width  !== sw) canvas.width  = sw;
    if (canvas.height !== sh) canvas.height = sh;
    const scale = Math.max(sw / img.width, sh / img.height);
    const rs = renderStateRef.current;
    rs.rw = img.width  * scale;
    rs.rh = img.height * scale;
    rs.ox = (sw - rs.rw) / 2;
    rs.oy = (sh - rs.rh) / 2;
    rs.currentIndex = -1;
  }, []);

  // ── updateCaptions ───────────────────────────────────────────
  const updateCaptions = useCallback((fi: number) => {
    CAPTIONS.forEach((cap, i) => {
      const el = captionRefs.current[i];
      if (!el) return;
      let o = 0;
      if (fi >= cap.fromFrame && fi <= cap.toFrame) {
        o = Math.min(
          Math.min((fi - cap.fromFrame) / FADE_FRAMES, 1),
          Math.min((cap.toFrame - fi)   / FADE_FRAMES, 1),
        );
      }
      el.style.opacity = String(o);
    });
  }, []);

  // ── updateWords ──────────────────────────────────────────────
  const updateWords = useCallback((wp: number) => {
    const easeOut = (t: number) =>
      1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 2);

    if (elegantSingleRef.current) {
      const tp = easeOut(wp / 0.35);
      elegantSingleRef.current.style.opacity   = String(tp);
      elegantSingleRef.current.style.transform = `translateY(${(1 - tp) * 20}px)`;
    }
    if (speedSingleRef.current) {
      speedSingleRef.current.style.opacity   = wp >= 0.35 ? "1" : "0";
      speedSingleRef.current.style.transform = "none";
    }
    const sc = speedLetters.current.length;
    speedLetters.current.forEach((span, i) => {
      if (!span) return;
      const start = 0.35 + (i / sc) * 0.25;
      const tp    = easeOut((wp - start) / 0.08);
      span.style.opacity   = String(tp);
      span.style.transform = `translateY(${(1 - tp) * 28}px)`;
    });
    if (luxurySingleRef.current) {
      luxurySingleRef.current.style.opacity   = wp >= 0.65 ? "1" : "0";
      luxurySingleRef.current.style.transform = "none";
    }
    const lc = luxuryLetters.current.length;
    luxuryLetters.current.forEach((span, i) => {
      if (!span) return;
      const idx   = lc - 1 - i;
      const start = 0.65 + (idx / lc) * 0.25;
      const tp    = easeOut((wp - start) / 0.08);
      span.style.opacity   = String(tp);
      span.style.transform = `translateY(${(1 - tp) * 28}px)`;
    });
  }, []);

  // ── updateInvert ─────────────────────────────────────────────
  const updateInvert = useCallback((ip: number) => {
    const t = 1 - Math.pow(1 - Math.min(Math.max(ip, 0), 1), 3);
    if (invertRef.current) invertRef.current.style.opacity = String(t);
    if (glowRef.current) {
      const base = parseFloat(glowRef.current.dataset.baseOpacity || "0");
      glowRef.current.style.opacity = String(base * Math.max(1 - ip * 2, 0));
    }
  }, []);

  // ── updateMarquee ────────────────────────────────────────────
  const updateMarquee = useCallback((mp: number) => {
    const easeOut = (t: number) =>
      1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
    const offsets = marqueeOffsetRef.current;

    if (singleStackRef.current) {
      singleStackRef.current.style.opacity = String(Math.max(1 - mp * 3, 0));
    }

    const rows = [
      { rowRef: speedMarqRef,   trackRef: speedTrackRef,   offset: offsets.speed,   delay: 0    },
      { rowRef: elegantMarqRef, trackRef: elegantTrackRef, offset: offsets.elegant, delay: 0.12 },
      { rowRef: luxuryMarqRef,  trackRef: luxuryTrackRef,  offset: offsets.luxury,  delay: 0.24 },
    ];
    rows.forEach(({ rowRef, trackRef, offset, delay }) => {
      if (!rowRef.current || !trackRef.current) return;
      const localMp = Math.min(Math.max((mp - delay) / (1 - delay), 0), 1);
      const tp      = easeOut(localMp);
      rowRef.current.style.opacity = String(tp);
      const tx = offset * (1 - tp);
      trackRef.current.style.transform          = `translateX(${tx}px)`;
      trackRef.current.style.animationPlayState = tp > 0.95 ? "running" : "paused";
    });
  }, []);

  // ── Effect: load frames ──────────────────────────────────────
  useEffect(() => {
    const loaded = { n: 0 };
    let lastPct  = -1;
    const loadFrame = async (i: number) => {
      try {
        const res  = await fetch(getFrameSrc(i));
        const blob = await res.blob();
        framesRef.current[i] = await createImageBitmap(blob);
      } catch (e) { console.warn(`Frame ${i} failed`, e); }
      loaded.n++;
      const pct = Math.round((loaded.n / FRAME_COUNT) * 100);
      if (pct !== lastPct && pct % 2 === 0) { lastPct = pct; setLoadProgress(pct); }
      if (loaded.n === FRAME_COUNT) { setLoadProgress(100); setReady(true); }
    };
    for (let i = 0; i < FRAME_COUNT; i++) loadFrame(i);
  }, []);

  // ── Effect: fitWords + resize ────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    fitWords();
    requestAnimationFrame(() => calcMarqueeOffsets());
    const onResize = () => { fitWords(); requestAnimationFrame(calcMarqueeOffsets); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [ready, fitWords, calcMarqueeOffsets]);

  // ── Effect: main hero scroll ─────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    const canvas  = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: false })!;
    handleResize();
    window.addEventListener("resize", handleResize);

    let lastFI = -1;
    const render = () => {
      const rs     = renderStateRef.current;
      const frames = framesRef.current;
      const ti     = Math.min(
        Math.floor(progressRef.current * (FRAME_COUNT - 1)),
        FRAME_COUNT - 1,
      );
      if (ti !== rs.currentIndex && frames[ti]) {
        rs.currentIndex = ti;
        ctx.drawImage(frames[ti], rs.ox, rs.oy, rs.rw, rs.rh);
      }
      if (ti !== lastFI) { lastFI = ti; updateCaptions(ti); }
      rafIdRef.current = requestAnimationFrame(render);
    };
    rafIdRef.current = requestAnimationFrame(render);

    document.body.style.overflow = "hidden";

    if (cardRef.current)     cardRef.current.style.willChange     = "height, border-radius, transform";
    if (navRef.current)      navRef.current.style.willChange      = "opacity, transform";
    if (headlineRef.current) headlineRef.current.style.willChange = "opacity, transform";

    [speedSingleRef, elegantSingleRef, luxurySingleRef].forEach(r => {
      if (!r.current) return;
      r.current.style.opacity   = "0";
      r.current.style.transform = "translateY(20px)";
      r.current.style.removeProperty("color");
    });
    speedLetters.current.forEach(el => {
      if (el) { el.style.opacity = "0"; el.style.transform = "translateY(28px)"; }
    });
    luxuryLetters.current.forEach(el => {
      if (el) { el.style.opacity = "0"; el.style.transform = "translateY(28px)"; }
    });
    [speedMarqRef, elegantMarqRef, luxuryMarqRef].forEach(r => {
      if (r.current) r.current.style.opacity = "0";
    });
    [speedTrackRef, elegantTrackRef, luxuryTrackRef].forEach(r => {
      if (r.current) {
        r.current.style.animationPlayState = "paused";
        r.current.style.transform          = "translateX(0)";
      }
    });

    gsap.set(cardRef.current,     { y: "-100vh" });
    gsap.set(navRef.current,      { opacity: 0, y: -20 });
    gsap.set(headlineRef.current, { opacity: 0, y: 30 });
    gsap.set(subRef.current,      { opacity: 0 });
    gsap.set(glowRef.current,     { opacity: 0 });
    gsap.set(invertRef.current,   { opacity: 0 });

    const TOTAL      = EXPAND_PX + CANVAS_SCROLL + SHRINK_PX + WORDS_PX + INVERT_PX + MARQUEE_PX;
    const easeInQuad = (t: number) => t * t;

    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .to(cardRef.current,     { y: 0,       duration: 1.4 })
      .to(navRef.current,      { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .to(headlineRef.current, { opacity: 1, y: 0, duration: 0.7 }, "-=0.2")
      .to(subRef.current,      { opacity: 1,        duration: 0.5 }, "-=0.3")
      .call(() => {
        document.body.style.overflow = "";
        setUnveiled(true);

        let scheduled = false;
        ScrollTrigger.create({
          trigger:         section,
          start:           "top top",
          end:             `+=${TOTAL}`,
          scrub:           true,
          pin:             true,
          pinSpacing:      true,
          anticipatePin:   1,
          refreshPriority: 1,
          onUpdate: (self) => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
              scheduled = false;

              const ep = Math.min(self.progress / (EXPAND_PX / TOTAL), 1);
              const fp = Math.max(
                Math.min((self.progress - EXPAND_PX / TOTAL) / (CANVAS_SCROLL / TOTAL), 1), 0,
              );
              const sp = easeInQuad(
                Math.min(Math.max((self.progress - (EXPAND_PX + CANVAS_SCROLL) / TOTAL) / (SHRINK_PX / TOTAL), 0), 1),
              );
              const wp = Math.min(
                Math.max((self.progress - (EXPAND_PX + CANVAS_SCROLL + SHRINK_PX) / TOTAL) / (WORDS_PX / TOTAL), 0), 1,
              );
              const ip = Math.min(
                Math.max((self.progress - (EXPAND_PX + CANVAS_SCROLL + SHRINK_PX + WORDS_PX) / TOTAL) / (INVERT_PX / TOTAL), 0), 1,
              );
              const mp = Math.min(
                Math.max((self.progress - (EXPAND_PX + CANVAS_SCROLL + SHRINK_PX + WORDS_PX + INVERT_PX) / TOTAL) / (MARQUEE_PX / TOTAL), 0), 1,
              );

              progressRef.current = fp;

              if (cardRef.current) {
                cardRef.current.style.height       = `${90 + ep * 10}vh`;
                const br = 80 * (1 - ep) + sp * 28;
                cardRef.current.style.borderRadius = `${sp * 28}px ${sp * 28}px ${br}px ${br}px`;
                cardRef.current.style.transform    = `scale(${1 - sp * 0.72})`;
                captionRefs.current.forEach(el => {
                  if (el)
                    el.style.opacity = String(
                      Math.max(parseFloat(el.style.opacity || "0") * (1 - sp * 3), 0),
                    );
                });
              }
              if (glowRef.current) {
                const baseGlow = Math.max((sp - 0.3) / 0.7, 0);
                glowRef.current.dataset.baseOpacity = String(baseGlow);
                glowRef.current.style.opacity       = String(baseGlow * Math.max(1 - ip * 2, 0));
                glowRef.current.style.transform     = `scale(${1 - sp * 0.72})`;
                glowRef.current.style.borderRadius  = `${sp * 28}px`;
              }

              updateWords(wp);
              updateInvert(ip);
              updateMarquee(mp);

              if (navRef.current) {
                navRef.current.style.opacity   = `${1 - ep}`;
                navRef.current.style.transform = `translateY(${-ep * 90}px)`;
              }
              if (headlineRef.current) {
                headlineRef.current.style.opacity   = `${1 - ep}`;
                headlineRef.current.style.transform = `translateY(${-ep * 40}px)`;
              }
              if (subRef.current) {
                subRef.current.style.opacity = `${Math.max(1 - ep, sp * 0.6)}`;
              }
            });
          },
        });
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });

    return () => {
      intro.kill();
      cancelAnimationFrame(rafIdRef.current);
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach(t => t.kill());
      document.body.style.overflow = "";
    };
  }, [ready, handleResize, updateCaptions, updateWords, updateInvert, updateMarquee]);

  // ── Effect: tape section ─────────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    const vsection = vsectionRef.current;
    const tapeTop  = tapeTopRef.current;
    const tapeBot  = tapeBotRef.current;
    if (!vsection || !tapeTop || !tapeBot) return;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease4 = (t: number) => 1 - Math.pow(1 - clamp(t), 4);
    const ease3 = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

    gsap.set(tapeTop, { opacity: 0, y: "48vh",  rotation: -6 });
    gsap.set(tapeBot, { opacity: 0, y: "-48vh", rotation: -6 });

    const DESC_TEXTS    = SLIDES.map(s => s.desc);
    const lastCharCount = [0, 0, 0];

    const txt0 = slideTextRefs.current[0];
    const img0 = slideImgRefs.current[0];
    if (txt0) { txt0.style.opacity = "1"; txt0.style.transform = "translateY(0)"; txt0.style.filter = "blur(0px)"; }
    if (img0) { img0.style.opacity = "0"; img0.style.transform = "scale(1.14)"; img0.style.filter = "blur(22px)"; }

    slideEyebrowRefs.current.forEach(el => {
      if (el) { el.style.opacity = "0"; el.style.transform = "translateY(18px)"; }
    });
    slideTitleRefs.current.forEach(el => {
      if (el) { el.style.opacity = "0"; el.style.transform = "translateY(40px)"; }
    });
    slideDescRefs.current.forEach(el => {
      if (el) { el.style.opacity = "0"; el.textContent = ""; }
    });
    [1, 2].forEach(i => {
      const txt = slideTextRefs.current[i];
      const img = slideImgRefs.current[i];
      if (txt) { txt.style.opacity = "0"; txt.style.transform = "translateY(72px)"; txt.style.filter = "blur(10px)"; }
      if (img) { img.style.opacity = "0"; img.style.transform = "scale(1.14)"; img.style.filter = "blur(22px)"; }
    });

    const animateContent = (idx: number, localP: number) => {
      const eyebrow = slideEyebrowRefs.current[idx];
      const title   = slideTitleRefs.current[idx];
      const desc    = slideDescRefs.current[idx];
      if (eyebrow) {
        const t = ease3(clamp(localP / 0.22));
        eyebrow.style.opacity   = String(t);
        eyebrow.style.transform = `translateY(${(1 - t) * 18}px)`;
      }
      if (title) {
        const t = ease3(clamp((localP - 0.22) / 0.28));
        title.style.opacity   = String(t);
        title.style.transform = `translateY(${(1 - t) * 40}px)`;
      }
      if (desc) {
        const pType = clamp((localP - 0.50) / 0.50);
        if (pType > 0) {
          desc.style.opacity = "1";
          const charCount = Math.floor(pType * DESC_TEXTS[idx].length);
          if (charCount !== lastCharCount[idx]) {
            lastCharCount[idx] = charCount;
            const showing = DESC_TEXTS[idx].slice(0, charCount);
            desc.textContent = charCount < DESC_TEXTS[idx].length ? showing + "▋" : showing;
          }
        } else {
          desc.style.opacity = "0";
          if (lastCharCount[idx] !== 0) { desc.textContent = ""; lastCharCount[idx] = 0; }
        }
      }
    };

    const applyTransition = (fromIdx: number, toIdx: number, t: number) => {
      const eTimg  = ease4(t);
      const eTtxt  = ease3(t);
      const eTfade = ease3(clamp(t));
      const fromTxt = slideTextRefs.current[fromIdx];
      const toTxt   = slideTextRefs.current[toIdx];
      const fromImg = slideImgRefs.current[fromIdx];
      const toImg   = slideImgRefs.current[toIdx];
      if (fromTxt) {
        fromTxt.style.transform = `translateY(${-eTtxt * 72}px)`;
        fromTxt.style.opacity   = String(clamp(1 - eTfade * 1.4));
        fromTxt.style.filter    = `blur(${eTtxt * 12}px)`;
      }
      const txtInT  = clamp((t - 0.20) / 0.80);
      const eTtxtIn = ease3(txtInT);
      if (toTxt) {
        toTxt.style.transform = `translateY(${(1 - eTtxtIn) * 72}px)`;
        toTxt.style.opacity   = String(clamp(eTtxtIn * 1.3));
        toTxt.style.filter    = `blur(${(1 - eTtxtIn) * 10}px)`;
      }
      if (fromImg) {
        fromImg.style.transform = `scale(${1 - eTimg * 0.12})`;
        fromImg.style.opacity   = String(clamp(1 - eTfade * 1.5));
        fromImg.style.filter    = `blur(${eTimg * 26}px)`;
      }
      if (toImg) {
        toImg.style.transform = `scale(${1.14 - eTimg * 0.14})`;
        toImg.style.opacity   = String(clamp(eTfade * 1.6 - 0.1));
        toImg.style.filter    = `blur(${(1 - eTimg) * 26}px)`;
      }
    };

    const forceHidden = (idx: number) => {
      const txt = slideTextRefs.current[idx];
      const img = slideImgRefs.current[idx];
      if (txt) txt.style.opacity = "0";
      if (img) img.style.opacity = "0";
    };

    const setFullyVisible = (idx: number) => {
      const txt = slideTextRefs.current[idx];
      const img = slideImgRefs.current[idx];
      if (txt) { txt.style.transform = "translateY(0)"; txt.style.opacity = "1"; txt.style.filter = "blur(0px)"; }
      if (img) { img.style.transform = "scale(1)";      img.style.opacity = "1"; img.style.filter = "blur(0px)"; }
    };

    const setTapesVisible = () => {
      tapeTop.style.opacity   = "1";
      tapeTop.style.transform = "translateY(0vh) rotate(-6deg)";
      tapeBot.style.opacity   = "1";
      tapeBot.style.transform = "translateY(0vh) rotate(-6deg)";
    };

    let scheduled = false;
    const st = ScrollTrigger.create({
      trigger: vsection, start: "top top", end: `+=${TAPE_TOTAL}`,
      pin: true, pinSpacing: true, scrub: true, anticipatePin: 1,
      onUpdate: (self) => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          const p = self.progress;

          if (p <= T_TAPES_END) {
            const pA = ease4(clamp(p / T_TAPES_END));
            tapeTop.style.opacity   = String(pA);
            tapeTop.style.transform = `translateY(${48 * (1 - pA)}vh) rotate(-6deg)`;
            tapeBot.style.opacity   = String(pA);
            tapeBot.style.transform = `translateY(${-48 * (1 - pA)}vh) rotate(-6deg)`;
            if (img0) {
              img0.style.transform = `scale(${1.14 - pA * 0.14})`;
              img0.style.opacity   = String(clamp(pA * 1.3));
              img0.style.filter    = `blur(${(1 - pA) * 22}px)`;
            }
          }

          if (p > T_TAPES_END && p < T_TR1_END) {
            setTapesVisible();
            if (p < T_S1_END) {
              setFullyVisible(0);
              animateContent(0, clamp((p - T_TAPES_END) / (T_S1_END - T_TAPES_END)));
            } else {
              applyTransition(0, 1, clamp((p - T_S1_END) / (T_TR1_END - T_S1_END)));
            }
          }

          if (p >= T_TR1_END && p < T_TR2_END) {
            setTapesVisible(); forceHidden(0);
            if (p < T_S2_END) {
              setFullyVisible(1);
              animateContent(1, clamp((p - T_TR1_END) / (T_S2_END - T_TR1_END)));
            } else {
              applyTransition(1, 2, clamp((p - T_S2_END) / (T_TR2_END - T_S2_END)));
            }
          }

          if (p >= T_TR2_END && p < T_S3_END) {
            setTapesVisible(); forceHidden(1);
            setFullyVisible(2);
            animateContent(2, clamp((p - T_TR2_END) / (T_S3_END - T_TR2_END)));
          }

          if (p >= T_S3_END) {
            const pOut = ease4(clamp((p - T_S3_END) / (1 - T_S3_END)));
            tapeTop.style.opacity   = String(1 - pOut);
            tapeTop.style.transform = `translateY(${pOut * 48}vh) rotate(-6deg)`;
            tapeBot.style.opacity   = String(1 - pOut);
            tapeBot.style.transform = `translateY(${-pOut * 48}vh) rotate(-6deg)`;
            const txt2 = slideTextRefs.current[2];
            const img2 = slideImgRefs.current[2];
            if (txt2) {
              txt2.style.transform = `translateY(${-pOut * 48}px)`;
              txt2.style.opacity   = String(clamp(1 - pOut * 1.5));
              txt2.style.filter    = `blur(${pOut * 10}px)`;
            }
            if (img2) {
              img2.style.transform = `scale(${1 - pOut * 0.10})`;
              img2.style.opacity   = String(clamp(1 - pOut * 1.4));
              img2.style.filter    = `blur(${pOut * 18}px)`;
            }
          }
        });
      },
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { st.kill(); };
  }, [ready]);

  // ── Effect: cars section ─────────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    const section = carsSectionRef.current;
    const left    = carsLeftRef.current;
    if (!section || !left) return;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease4 = (t: number) => 1 - Math.pow(1 - clamp(t), 4);
    const ease3 = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

    const N        = CAR_CARDS.length;
    const STRIP_N  = N;
    const ORIG_END = CARS_ORIG_PX / CARS_TOTAL;

    carsCardRefs.current.forEach(el => {
      if (el) {
        el.style.transform = "translateY(0px)";
        el.style.opacity   = "1";
        const img = el.querySelector<HTMLImageElement>(".cars-card__img");
        if (img) img.style.filter = "brightness(0.72)";
      }
    });
    carsHeadingRefs.current.forEach(el => {
      if (el) { el.style.opacity = "0"; el.style.transform = "translateY(18px)"; el.style.filter = "blur(6px)"; }
    });
    if (carsFifthRef.current) {
      carsFifthRef.current.style.width   = "100%";
      carsFifthRef.current.style.opacity = "1";
      carsFifthRef.current.style.filter  = "blur(18px)";
    }
    if (carsFifthStarRef.current)    carsFifthStarRef.current.style.opacity    = "0";
    if (carsProgressFillRef.current) carsProgressFillRef.current.style.height  = "0%";
    if (carsRightRef.current)        carsRightRef.current.style.opacity        = "1";
    carsIndicatorRefs.current.forEach(el => {
      if (el) el.classList.remove("cars-right__dot--active");
    });

    let scheduled = false;
    const st = ScrollTrigger.create({
      trigger: section, start: "top top", end: `+=${CARS_TOTAL}`,
      pin: true, pinSpacing: true, scrub: true, anticipatePin: 1,
      onUpdate: (self) => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          const p     = self.progress;
          const H     = left.clientHeight;
          const peekH = H * 0.10;
          const pOrig = clamp(p / ORIG_END);

          for (let i = 0; i < STRIP_N; i++) {
            const el      = carsCardRefs.current[i];
            const heading = carsHeadingRefs.current[i];
            if (!el) continue;

            const phaseStart = i / STRIP_N;
            const phaseEnd   = (i + 1) / STRIP_N;
            const localP     = clamp((pOrig - phaseStart) / (phaseEnd - phaseStart));
            const eT         = ease4(localP);
            const targetY    = (i + 1) * peekH - H;

            el.style.transform = `translateY(${eT * targetY}px)`;
            const img = el.querySelector<HTMLImageElement>(".cars-card__img");
            if (img) img.style.filter = `brightness(${1 - eT * 0.30})`;

            if (heading) {
              const headingP = clamp((localP - 0.75) / 0.25);
              const hT       = ease4(headingP);
              heading.style.opacity   = String(hT);
              heading.style.transform = `translateY(${(1 - hT) * 18}px)`;
              heading.style.filter    = `blur(${(1 - hT) * 6}px)`;
            }
          }

          if (p <= ORIG_END) {
            const peekY = -(H - peekH);
            if (carsFifthRef.current) {
              carsFifthRef.current.style.transform = `translateY(${peekY * pOrig}px)`;
              carsFifthRef.current.style.filter    = "blur(18px)";
            }
          }

          if (carsProgressFillRef.current) {
            carsProgressFillRef.current.style.height = `${pOrig * 100}%`;
          }

          let activeCard = 0;
          for (let i = 1; i < N; i++) {
            if (pOrig >= (i - 1) / STRIP_N + 0.5 / STRIP_N) activeCard = i;
          }
          carsIndicatorRefs.current.forEach((el, i) => {
            if (!el) return;
            if (i === activeCard) el.classList.add("cars-right__dot--active");
            else el.classList.remove("cars-right__dot--active");
          });

          if (p > ORIG_END) {
            const fifthP = clamp((p - ORIG_END) / (1 - ORIG_END));

            left.style.overflow = "visible";
            if (carsFifthRef.current) carsFifthRef.current.style.zIndex = "10";

            const heightP  = clamp(fifthP / 0.5);
            const eHeight  = ease4(heightP);
            const peekY    = -(H - peekH);
            const currentY = peekY * (1 - eHeight);

            const widthP = clamp((fifthP - 0.5) / 0.32);
            const eWidth = ease4(widthP);
            const blurP  = clamp((fifthP - 0.82) / 0.18);
            const blurPx = 18 * (1 - ease4(blurP));

            if (carsFifthRef.current) {
              carsFifthRef.current.style.transform = `translateY(${currentY}px)`;
              carsFifthRef.current.style.filter    = `blur(${blurPx.toFixed(2)}px)`;
              const leftW = left.clientWidth;
              const fullW = window.innerWidth;
              carsFifthRef.current.style.width = `${leftW + eWidth * (fullW - leftW)}px`;
            }

            if (carsFifthStarRef.current) {
              const starP = clamp((fifthP - 0.45) / 0.55);
              carsFifthStarRef.current.style.opacity = String(ease3(starP) * 0.10);
            }

            const fadeT = clamp(fifthP * 2.2);
            carsCardRefs.current.forEach(el => {
              if (el) el.style.opacity = String(Math.max(1 - fadeT, 0));
            });
            if (carsRightRef.current) {
              carsRightRef.current.style.opacity = String(clamp(1 - fadeT * 1.1));
            }
          } else {
            left.style.overflow = "hidden";
            if (carsFifthRef.current) {
              carsFifthRef.current.style.width   = "100%";
              carsFifthRef.current.style.zIndex  = "0";
              carsFifthRef.current.style.filter  = "blur(18px)";
            }
            if (carsRightRef.current) carsRightRef.current.style.opacity = "1";
            carsCardRefs.current.forEach(el => {
              if (el && parseFloat(el.style.opacity || "1") < 0.99) el.style.opacity = "1";
            });
          }
        });
      },
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { st.kill(); };
  }, [ready]);

  // ── Effect: footer IntersectionObserver ──────────────────────
  useEffect(() => {
    const targets = [
      footerWordmarkRef.current,
      footerTaglineRef.current,
      footerRuleRef.current,
      footerYearRef.current,
    ];
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("is-visible"); }),
      { threshold: 0.15 },
    );
    targets.forEach(el => { if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ready]);

  // ── render ───────────────────────────────────────────────────
  if (!ready) {
    return (
      <HeroContext.Provider value={{ ready, unveiled, loadProgress }}>
        <LoadingOverlay progress={loadProgress} />
      </HeroContext.Provider>
    );
  }

  return (
    <HeroContext.Provider value={{ ready, unveiled, loadProgress }}>
      <Navbar
        navRef={navRef}
        brandName="Mercedes-Benz"
        ctaLabel="Investors"
        ctaHref="#investors"
      />

      <main className="hero-main">
        <section ref={sectionRef} className="scroll-section">
          <WordsLayer
            invertRef={invertRef}
            glowRef={glowRef}
            singleStackRef={singleStackRef}
            speedSingleRef={speedSingleRef}
            elegantSingleRef={elegantSingleRef}
            luxurySingleRef={luxurySingleRef}
            speedLetters={speedLetters}
            luxuryLetters={luxuryLetters}
            speedMarqRef={speedMarqRef}
            elegantMarqRef={elegantMarqRef}
            luxuryMarqRef={luxuryMarqRef}
            speedTrackRef={speedTrackRef}
            elegantTrackRef={elegantTrackRef}
            luxuryTrackRef={luxuryTrackRef}
            makeTrack={makeTrack}
          />
          <HeroCard
            cardRef={cardRef}
            canvasRef={canvasRef}
            headlineRef={headlineRef}
            subRef={subRef}
            captionRefs={captionRefs}
            captions={CAPTIONS}
            line1={line1}
            line2={line2}
            subCopy={subCopy}
          />
        </section>
      </main>

      <div style={{ visibility: unveiled ? "visible" : "hidden" }}>
        <TapeSectionUI
          vsectionRef={vsectionRef}
          tapeTopRef={tapeTopRef}
          tapeBotRef={tapeBotRef}
          slideTextRefs={slideTextRefs}
          slideImgRefs={slideImgRefs}
          slideEyebrowRefs={slideEyebrowRefs}
          slideTitleRefs={slideTitleRefs}
          slideDescRefs={slideDescRefs}
          slides={SLIDES}
          makeTapeItems={makeTapeItems}
        />

        <CarsSectionUI
          carsSectionRef={carsSectionRef}
          carsLeftRef={carsLeftRef}
          carsRightRef={carsRightRef}
          carsCardRefs={carsCardRefs}
          carsHeadingRefs={carsHeadingRefs}
          carsFifthRef={carsFifthRef}
          carsFifthStarRef={carsFifthStarRef}
          carsProgressFillRef={carsProgressFillRef}
          carsIndicatorRefs={carsIndicatorRefs}
          cards={CAR_CARDS}
        />

        <SiteFooter
          footerRef={footerRef}
          wordmarkRef={footerWordmarkRef}
          taglineRef={footerTaglineRef}
          ruleRef={footerRuleRef}
          yearRef={footerYearRef}
        />
      </div>
    </HeroContext.Provider>
  );
}
