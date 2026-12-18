export const snailUnits = 160;

export function createSnailPainter() {
  const shell = new Path2D();
  shell.arc(-14, -5, 37, 0, Math.PI * 2);
  const spiral = new Path2D();
  spiral.moveTo(6, 25);
  spiral.bezierCurveTo(-40, 47, -58, -28, -15, -32);
  spiral.bezierCurveTo(23, -36, 24, 19, -10, 17);
  spiral.bezierCurveTo(-37, 16, -33, -19, -13, -17);
  spiral.bezierCurveTo(2, -16, 0, 3, -12, 1);

  return function paintSnail(ctx: CanvasRenderingContext2D, elapsed: number) {
    const stretch = Math.sin(elapsed * 2.4);
    const head = 46 + 4 * stretch;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#222";

    // The two feelers sway independently as the neck stretches.
    for (const side of [-1, 1]) {
      const tip = head + side * 16 + 4 * Math.sin(elapsed * 1.8 + side);
      const top = -34 + side * 4 + 3 * stretch;
      ctx.beginPath();
      ctx.moveTo(head, 2);
      ctx.lineTo(tip, top);
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(tip, top, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#111";
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(-69, 37);
    ctx.bezierCurveTo(-43, 26, -36, 10, 16, 20);
    ctx.bezierCurveTo(33, 23, head - 19, -10, head, -10);
    ctx.bezierCurveTo(head + 24, -10, head + 8, 39, 28, 39);
    ctx.quadraticCurveTo(-25, 45, -69, 37);
    ctx.closePath();
    ctx.fillStyle = "#888";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.translate(-2 * stretch, 0);
    ctx.fillStyle = "#bbb";
    ctx.fill(shell);
    ctx.stroke(shell);
    ctx.lineWidth = 6;
    ctx.stroke(spiral);
  };
}
