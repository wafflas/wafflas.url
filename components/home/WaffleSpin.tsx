"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { createAsciiObject, type AsciiObjectInstance } from "@/components/ui/AsciiWaffle";
import { asciiGlyphs } from "@/lib/ascii/glyphs";

const autoRotateSpeed = 2;

type IntroBridge = {
  active: boolean;
  spinning: boolean;
  assemble: (canvas: HTMLCanvasElement) => void;
  finish: () => void;
};

type WaffleSpinApi = {
  loaded: boolean;
  registerSlot: (el: HTMLElement | null) => void;
  setIntro: (intro: IntroBridge | null) => void;
};

const WaffleSpinContext = createContext<WaffleSpinApi | null>(null);

function placeCanvas(
  canvas: HTMLCanvasElement,
  slot: HTMLElement | null,
  hidden: HTMLElement | null,
) {
  const parent = slot ?? hidden;
  if (!parent || canvas.parentElement === parent) return;
  parent.appendChild(canvas);
}

export function WaffleSpinProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const hiddenRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const instanceRef = useRef<AsciiObjectInstance | null>(null);
  const introRef = useRef<IntroBridge | null>(null);
  const firstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [intro, setIntroState] = useState<IntroBridge | null>(null);

  const setIntro = useCallback((next: IntroBridge | null) => {
    introRef.current = next;
    setIntroState(next);
    if (next?.active && firstCanvasRef.current) {
      next.assemble(firstCanvasRef.current);
    }
  }, []);

  const registerSlot = useCallback((el: HTMLElement | null) => {
    slotRef.current = el;
    const canvas = canvasRef.current;
    if (!canvas) return;
    placeCanvas(canvas, el, hiddenRef.current);
    instanceRef.current?.resize();
    if (el) instanceRef.current?.resume();
  }, []);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 block size-full select-none";
    canvas.draggable = false;
    canvas.addEventListener("dragstart", (event) => event.preventDefault());
    canvasRef.current = canvas;
    placeCanvas(canvas, slotRef.current, hiddenRef.current);

    const instance = createAsciiObject(
      { canvas },
      {
        src: "/waffle3d.glb",
        ascii: true,
        charset: asciiGlyphs,
        colored: false,
        color: "#000000",
        exposure: 0.85,
        cellSize: 3.5,
        edgeContrast: 3.5,
        contrast: 2.2,
        environmentIntensity: 0.8,
        scale: 3.6,
        yOffset: -0.3,
        autoRotate: introRef.current?.spinning ?? true,
        autoRotateSpeed,
        orbit: !(introRef.current?.active ?? false),
        zoom: false,
        floatIntensity: 0,
        rotationIntensity: 0,
        onLoad: () => setLoaded(true),
        onFirstRender: (frame) => {
          firstCanvasRef.current = frame;
          introRef.current?.assemble(frame);
        },
        onError: () => {
          setLoaded(false);
          introRef.current?.finish();
        },
      },
    );
    instanceRef.current = instance;

    return () => {
      instance?.destroy();
      instanceRef.current = null;
      canvas.remove();
      canvasRef.current = null;
      firstCanvasRef.current = null;
    };
  }, []);

  useEffect(() => {
    instanceRef.current?.setOptions({
      autoRotate: intro?.spinning ?? true,
      autoRotateSpeed,
      orbit: !(intro?.active ?? false),
      onLoad: () => setLoaded(true),
      onFirstRender: (frame) => {
        firstCanvasRef.current = frame;
        introRef.current?.assemble(frame);
      },
      onError: () => {
        setLoaded(false);
        introRef.current?.finish();
      },
    });
  }, [intro]);

  return (
    <WaffleSpinContext.Provider value={{ loaded, registerSlot, setIntro }}>
      <div
        ref={hiddenRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 -left-[9999px] aspect-5/4 w-[36rem] overflow-hidden"
      />
      {children}
    </WaffleSpinContext.Provider>
  );
}

export function useWaffleSpin() {
  const api = useContext(WaffleSpinContext);

  if (!api) {
    throw new Error("useWaffleSpin must be used inside WaffleSpinProvider");
  }

  return api;
}
