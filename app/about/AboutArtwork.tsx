"use client";

import { useEffect, useRef } from "react";
import { paintAsciiGrid } from "@/lib/ascii/glyphs";
import { createDeskPainter, deskHeight, deskWidth } from "./deskScene";

const frameInterval = 1000 / 16;

export function AboutArtwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const sample = document.createElement("canvas");
    const sampler = sample.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context || !sampler) return;

    const paintDesk = createDeskPainter();
    const font = getComputedStyle(canvas).fontFamily;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let elapsed = reducedMotion.matches ? 4.15 : 0;
    let inView = false;

    function draw() {
      if (!context || !sampler || !width || !height) return;
      sampler.clearRect(0, 0, sample.width, sample.height);
      sampler.save();
      sampler.scale(sample.width / deskWidth, sample.height / deskHeight);
      paintDesk(sampler, elapsed);
      sampler.restore();

      context.clearRect(0, 0, width, height);
      paintAsciiGrid(context, sampler, { left: 0, top: 0, width, height });
    }

    function resize() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const fontSize = width < 420 ? 5.5 : 6.5;
      sample.width = Math.ceil(width / (fontSize * 0.66));
      sample.height = Math.ceil(height / fontSize);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = "#000";
      context.font = `${fontSize}px ${font}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      draw();
    }

    function animate(now: number) {
      if (!lastFrame) lastFrame = now;
      const delta = now - lastFrame;
      if (delta >= frameInterval) {
        elapsed += delta / 1000;
        lastFrame = now;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      lastFrame = 0;
      if (inView && !reducedMotion.matches && !document.hidden) {
        frame = requestAnimationFrame(animate);
      }
    }

    const resizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateMotion();
    });
    resizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    reducedMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      reducedMotion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="ASCII drawing of a desk at 2 a.m. with a CRT monitor, a mug of coffee, and a small beetle"
      className="pointer-events-none block aspect-[32/25] w-full opacity-80"
    />
  );
}
