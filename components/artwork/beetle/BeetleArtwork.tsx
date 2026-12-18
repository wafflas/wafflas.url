"use client";

import { useEffect, useRef } from "react";
import { useArtworkTimes } from "../shared/ArtworkPositionContext";
import { createBeetlePainter } from "./beetle";
import { paintAsciiGrid } from "../shared/glyphs";

const spriteUnits = 156;
const lapSeconds = 36;
const frameInterval = 1000 / 24;

export function BeetleArtwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const times = useArtworkTimes();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const sample = document.createElement("canvas");
    const sampler = sample.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context || !sampler) return;

    const paintBeetle = createBeetlePainter();
    const font = getComputedStyle(canvas).fontFamily;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let spriteSize = 0;
    let frame = 0;
    let lastFrame = 0;

    function draw() {
      if (!context || !sampler || !width || !height) return;
      const elapsed = times.current.beetle;
      const { width: columns, height: rows } = sample;
      const progress = (elapsed / lapSeconds) * 2 * Math.PI - 0.84;
      const rangeX = Math.max(0, width - spriteSize) * 0.46;
      const rangeY = Math.max(0, height - spriteSize) * 0.37;
      const cross = 2 * progress + 0.65;
      const x = width / 2 + rangeX * Math.sin(progress);
      const y = height / 2 + rangeY * Math.sin(cross);
      // The direction of travel also turns the creature through the figure eight.
      const heading = Math.atan2(2 * rangeY * Math.cos(cross), rangeX * Math.cos(progress));

      sampler.clearRect(0, 0, columns, rows);
      sampler.save();
      sampler.translate(columns / 2, rows / 2);
      sampler.scale(columns / spriteUnits, rows / spriteUnits);
      sampler.rotate(heading);
      paintBeetle(sampler, elapsed);
      sampler.restore();

      context.clearRect(0, 0, width, height);
      paintAsciiGrid(context, sampler, {
        left: x - spriteSize / 2,
        top: y - spriteSize / 2,
        width: spriteSize,
        height: spriteSize,
      });
    }

    function resize() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const fontSize = width < 560 ? 6 : 8;
      spriteSize = Math.min(width * 0.32, height * 0.55, 190);
      sample.width = Math.ceil(spriteSize / (fontSize * 0.66));
      sample.height = Math.ceil(spriteSize / fontSize);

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
        times.current.beetle += delta / 1000;
        lastFrame = now;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      lastFrame = 0;
      if (!reducedMotion.matches && !document.hidden) {
        frame = requestAnimationFrame(animate);
      }
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reducedMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    resize();
    updateMotion();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
    };
  }, [times]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-40 sm:opacity-55"
    />
  );
}
