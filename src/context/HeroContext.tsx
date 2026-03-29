import { createContext, useContext } from "react";

interface HeroCtx {
  ready: boolean;
  unveiled: boolean;
  loadProgress: number;
}

export const HeroContext = createContext<HeroCtx>({
  ready: false,
  unveiled: false,
  loadProgress: 0,
});

export const useHero = () => useContext(HeroContext);