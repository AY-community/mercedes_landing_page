import Building      from "../assets/building.jpeg";
import history       from "../assets/history.jpg";
import rarecollection from "../assets/rarecollection.jpg";
import GClass        from "../assets/gclass.webp";
import CClass        from "../assets/cclass.webp";
import Vintage       from "../assets/vintage.jpg";
import F1            from "../assets/f1.avif";

export const FRAME_COUNT   = 258;
export const CANVAS_SCROLL = 10000;
export const EXPAND_PX     = 1000;
export const SHRINK_PX     = 1100;
export const WORDS_PX      = 1600;
export const INVERT_PX     = 1000;
export const MARQUEE_PX    = 1600;
export const REPEAT        = 12;
export const FADE_FRAMES   = 10;

export const TAPE_TOTAL  = 11000;
export const T_TAPES_END = 0.08;
export const T_S1_END    = 0.30;
export const T_TR1_END   = 0.40;
export const T_S2_END    = 0.62;
export const T_TR2_END   = 0.74;
export const T_S3_END    = 0.90;

export const CARS_ORIG_PX  = 5500;
export const CARS_FIFTH_PX = 1800;
export const CARS_TOTAL    = CARS_ORIG_PX + CARS_FIFTH_PX;

export const getFrameSrc = (i: number): string =>
  `/frames/frame${String(i + 1).padStart(4, "0")}.jpg`;

export const CAPTIONS = [
  {
    id: 0,
    fromFrame: 0,
    toFrame: 60,
    label: "CRAFTED",
    body: "Every curve sculpted\nwith obsessive precision.",
    position: { top: "12%", right: "5%" },
    align: "right" as const,
  },
  {
    id: 1,
    fromFrame: 120,
    toFrame: 200,
    label: "ENGINEERED",
    body: "Raw power balanced\nwith effortless control.",
    position: { bottom: "18%", left: "5%" },
    align: "left" as const,
  },
];

export const SLIDES = [
  {
    eyebrow:  "Architecture",
    title:    "Our\nBuilding",
    desc:     "A landmark of architectural precision and bold modern design — the physical embodiment of our vision.",
    img:      Building,
    textSide: "left" as const,
  },
  {
    eyebrow:  "Heritage",
    title:    "Our\nHistory",
    desc:     "Over a century of relentless innovation, uncompromising craftsmanship, and a legacy that defined the road.",
    img:      history,
    textSide: "right" as const,
  },
  {
    eyebrow:  "Collection",
    title:    "Rare\nCollection",
    desc:     "Exclusive masterpieces crafted for the few who seek the extraordinary — where rarity meets perfection.",
    img:      rarecollection,
    textSide: "left" as const,
  },
];

export const CAR_CARDS = [
  { img: GClass,  heading: "TERRAIN",  sub: "G-Class",  accent: "#4a6741" },
  { img: CClass,  heading: "PRESTIGE", sub: "C-Class",  accent: "#8b6f47" },
  { img: Vintage, heading: "VINTAGE",  sub: "Heritage", accent: "#7a5c3a" },
  { img: F1,      heading: "SAVAGE",   sub: "AMG F1",   accent: "#8b1a1a" },
];