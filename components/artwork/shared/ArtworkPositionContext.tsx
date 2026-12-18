"use client";

import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";

type ArtworkTimes = { snail: number; beetle: number };
const ArtworkPositionContext = createContext<RefObject<ArtworkTimes> | null>(
  null,
);

export function ArtworkPositionProvider({ children }: { children: ReactNode }) {
  const times = useRef<ArtworkTimes>({ snail: 0, beetle: 0 });

  return (
    <ArtworkPositionContext.Provider value={times}>
      {children}
    </ArtworkPositionContext.Provider>
  );
}

export function useArtworkTimes() {
  const times = useContext(ArtworkPositionContext);
  if (!times)
    throw new Error("useArtworkTimes requires ArtworkPositionProvider");
  return times;
}
