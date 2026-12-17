import { createBeetlePainter } from "@/lib/ascii/beetle";

export const deskWidth = 640;
export const deskHeight = 500;
const sceneDuration = 13;

type Surface = readonly [outline: string, shade: string];

const supports: Surface[] = [
  ["M 157 276 H 173 L 167 411 H 155 Z M 530 269 H 548 L 560 418 H 547 Z", "#999"],
  ["M 94 384 L 570 384 L 574 396 H 90 Z", "#979797"],
  ["M 82 323 H 108 L 91 445 L 77 453 H 66 Z", "#454545"],
  ["M 88 325 H 98 L 84 443 L 77 449 Z", "#a4a4a4"],
  ["M 560 323 H 582 L 601 450 L 579 451 Z", "#515151"],
  ["M 561 326 H 570 L 587 447 H 579 Z", "#a4a4a4"],
];

const monitor: Surface[] = [
  ["M 255 269 L 374 268 L 397 282 L 391 291 L 247 289 L 237 284 Z", "#636363"],
  ["M 274 252 H 349 L 357 273 L 341 279 H 267 Z", "#a1a1a1"],
  ["M 212 115 L 268 88 L 451 90 Q 467 92 473 103 L 478 220 Q 479 230 468 238 L 411 272 Z", "#656565"],
  ["M 212 115 L 268 88 L 451 90 Q 464 91 470 101 L 417 132 Z", "#ababab"],
  ["M 416 134 L 470 104 L 477 219 Q 478 230 468 238 L 418 269 Z", "#515151"],
  ["M 215 113 L 405 124 Q 420 125 421 141 L 423 258 Q 422 272 409 274 L 211 266 Q 199 265 198 251 L 199 130 Q 200 116 215 113 Z", "#686868"],
  ["M 215 121 L 402 131 Q 412 132 413 144 L 415 254 Q 414 266 406 267 L 214 259 Q 206 258 206 248 L 207 133 Q 207 123 215 121 Z", "#b0b0b0"],
  ["M 225 145 Q 227 136 238 137 L 387 145 Q 399 146 400 158 L 401 235 Q 399 249 386 250 L 237 244 Q 224 243 223 229 Z", "#424242"],
];

const keyboard: Surface[] = [
  ["M 225 292 L 374 292 L 415 313 L 403 325 L 213 323 L 204 315 Z", "#626262"],
  ["M 225 292 L 374 292 L 408 312 L 397 317 L 212 316 L 207 311 Z", "#b7b7b7"],
];

const mug: Surface[] = [
  ["M 142 246 C 168 233 182 269 153 276 L 151 268 C 171 262 165 247 148 254 Z", "#656565"],
  ["M 100 243 Q 125 229 153 243 L 147 281 Q 144 291 125 291 Q 109 290 106 281 Z", "#858585"],
  ["M 107 248 Q 116 253 123 254 L 123 285 Q 115 284 112 277 Z", "#c2c2c2"],
];

const route = [
  { time: 2, x: 392, y: 217, angle: 0.1, opacity: 1 },
  { time: 3.55, x: 452, y: 232, angle: 0.1, opacity: 1 },
  { time: 4.7, x: 452, y: 232, angle: 0.1, opacity: 1 },
  { time: 6.5, x: 530, y: 284, angle: 0.6, opacity: 1 },
  { time: 7.3, x: 538, y: 330, angle: 1.65, opacity: 1 },
  { time: 8.05, x: 507, y: 403, angle: 2.5, opacity: 1 },
  { time: 9.75, x: 422, y: 421, angle: 3.13, opacity: 0 },
];

function prepareSurfaces(surfaces: Surface[]) {
  return surfaces.map(([outline, shade]) => ({ path: new Path2D(outline), shade }));
}

function fillSurfaces(painter: CanvasRenderingContext2D, surfaces: ReturnType<typeof prepareSurfaces>) {
  for (const { path, shade } of surfaces) {
    painter.fillStyle = shade;
    painter.fill(path);
  }
}

export function createDeskPainter() {
  const paintBeetle = createBeetlePainter();
  const deskLegs = prepareSurfaces(supports);
  const monitorHousing = prepareSurfaces(monitor);
  const keyboardHousing = prepareSurfaces(keyboard);
  const coffee = prepareSurfaces(mug);
  const tableTop = new Path2D("M 53 310 L 171 261 L 554 262 L 619 310 Q 624 314 618 321 L 59 321 Z");
  const tableEdge = new Path2D("M 53 311 L 620 313 L 616 332 L 57 330 Z");
  const screen = new Path2D("M 230 153 Q 231 145 241 146 L 383 153 Q 393 154 394 164 L 393 229 Q 392 240 381 241 L 241 236 Q 230 235 230 223 Z");
  const hangingCables = new Path2D(`M 482 280 C 481 330 484 352 510 359 S 549 374 529 401
    S 494 431 536 433 Q 558 431 570 443
    M 509 279 C 527 317 565 329 543 354 S 470 361 476 395 S 508 419 460 433 Q 436 439 407 434`);
  const deskCables = new Path2D(`M 469 231 C 507 231 520 259 505 279 S 463 285 478 271
    S 546 277 549 298 M 454 251 C 475 249 507 248 519 272 Q 535 290 562 286`);

  function drawBeetle(painter: CanvasRenderingContext2D, phase: number) {
    const stop = route.findIndex((point) => point.time > phase);
    if (stop < 1) return;

    const from = route[stop - 1];
    const to = route[stop];
    const t = (phase - from.time) / (to.time - from.time);
    const ease = t * t * (3 - 2 * t);
    painter.save();
    painter.translate(from.x + (to.x - from.x) * ease, from.y + (to.y - from.y) * ease);
    painter.rotate(from.angle + (to.angle - from.angle) * ease);
    painter.scale(0.52, 0.52);
    painter.globalAlpha = from.opacity + (to.opacity - from.opacity) * ease;
    paintBeetle(painter, phase);
    painter.restore();
  }

  return function paintDesk(painter: CanvasRenderingContext2D, elapsed: number) {
    const phase = elapsed % sceneDuration;
    painter.lineCap = "round";
    painter.lineJoin = "round";

    painter.save();
    painter.translate(323, 441);
    painter.scale(1, 0.095);
    const shadow = painter.createRadialGradient(0, 0, 35, 0, 0, 281);
    shadow.addColorStop(0, "#8c8c8c80");
    shadow.addColorStop(1, "#8c8c8c00");
    painter.fillStyle = shadow;
    painter.fillRect(-281, -281, 562, 562);
    painter.restore();

    fillSurfaces(painter, deskLegs);
    painter.strokeStyle = "#464646";
    painter.lineWidth = 4;
    painter.stroke(hangingCables);

    const wood = painter.createLinearGradient(0, 261, 0, 322);
    wood.addColorStop(0, "#bdbdbd");
    wood.addColorStop(1, "#969696");
    painter.fillStyle = wood;
    painter.fill(tableTop);
    painter.lineWidth = 2.5;
    painter.stroke(tableTop);
    painter.lineWidth = 4;
    painter.stroke(deskCables);

    // The case and the front edge are painted over the beetle to hide it as it moves behind them.
    drawBeetle(painter, phase);
    fillSurfaces(painter, monitorHousing);
    painter.save();
    painter.clip(screen);
    const glass = painter.createLinearGradient(0, 146, 0, 241);
    glass.addColorStop(0, "#292929");
    glass.addColorStop(0.48, "#454545");
    glass.addColorStop(1, "#242424");
    painter.fillStyle = glass;
    painter.fill(screen);
    painter.fillStyle = "#77777748";
    for (let y = 151; y < 242; y += 7) painter.fillRect(225, y, 175, 2);
    painter.font = "bold 34px monospace";
    painter.textAlign = "center";
    painter.textBaseline = "middle";
    painter.fillStyle = "#f1f1f1";
    painter.fillText("02:00", 310, 193);
    if (elapsed % 1.5 < 0.85) painter.fillRect(363, 202, 12, 4);
    painter.restore();
    painter.fillStyle = "#414141";
    painter.fillRect(389, 255, 8, 3);

    fillSurfaces(painter, keyboardHousing);
    painter.fillStyle = "#555";
    for (let row = 0; row < 3; row++) {
      for (let column = 0; column < 10; column++) {
        painter.fillRect(230 - row * 4 + column * 15, 296 + row * 5, 9 + row, 2.8);
      }
    }
    fillSurfaces(painter, coffee);
    painter.fillStyle = "#484848";
    painter.beginPath();
    painter.ellipse(126, 243, 25, 8, 0, 0, 2 * Math.PI);
    painter.fill();
    painter.strokeStyle = "#b6b6b6";
    painter.lineWidth = 3;
    painter.stroke();

    for (let curl = 0; curl < 2; curl++) {
      const rise = (elapsed / 3.8 + curl / 2) % 1;
      const y = 230 - rise * 50;
      const x = 119 + curl * 13 + Math.sin(rise * 5 + curl) * 5;
      painter.strokeStyle = "#777";
      painter.globalAlpha = Math.sin(rise * Math.PI) * 0.53;
      painter.beginPath();
      painter.moveTo(x, y);
      painter.bezierCurveTo(x + 13, y - 10, x - 10, y - 17, x + 3, y - 27);
      painter.stroke();
    }
    painter.globalAlpha = 1;

    painter.fillStyle = "#494949";
    painter.fill(tableEdge);
    painter.strokeStyle = "#b1b1b1";
    painter.lineWidth = 2;
    painter.beginPath();
    painter.moveTo(58, 314);
    painter.lineTo(615, 316);
    painter.stroke();
  };
}
