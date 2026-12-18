"use client";

import { useEffect, useRef } from "react";
import { useArtworkTimes } from "../shared/ArtworkPositionContext";
import { paintAsciiGrid } from "../shared/glyphs";
import { createSnailPainter, snailUnits } from "./snail";

const lapSeconds = 48;
const frameInterval = 1000 / 24;

export function SnailArtwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const times = useArtworkTimes();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const sample = document.createElement("canvas");
    const sampler = sample.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context || !sampler) return;

    const paintSnail = createSnailPainter();
    const font = getComputedStyle(canvas).fontFamily;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let size = 0;
    let inView = false;

    function draw() {
      if (!context || !sampler || !width || !height) return;
      const elapsed = times.current.snail;
      // Two vertical waves per lap make a figure eight through the text.
      const angle = (elapsed / lapSeconds) * 2 * Math.PI - Math.PI / 4;
      const rangeX = (width - size) * 0.46;
      const rangeY = (height - size) * 0.37;
      const x = width / 2 + rangeX * Math.sin(angle);
      const y = height / 2 - rangeY * Math.sin(2 * angle);
      const heading = Math.atan2(
        -2 * rangeY * Math.cos(2 * angle),
        rangeX * Math.cos(angle),
      );
      const { width: columns, height: rows } = sample;
      sampler.clearRect(0, 0, columns, rows);
      sampler.save();
      sampler.translate(columns / 2, rows / 2);
      sampler.scale(columns / snailUnits, rows / snailUnits);
      sampler.rotate(heading);
      paintSnail(sampler, elapsed);
      sampler.restore();

      context.clearRect(0, 0, width, height);
      paintAsciiGrid(context, sampler, {
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
      });
    }

    function resize() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.min(width * 0.32, height, 144);
      const fontSize = size / 30;
      sample.width = Math.ceil(size / (fontSize * 0.66));
      sample.height = 30;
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
        times.current.snail += delta / 1000;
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
  }, [times]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Small ASCII snail with a spiral shell"
      className="pointer-events-none absolute inset-0 size-full opacity-40 sm:opacity-55"
    />
  );
}
