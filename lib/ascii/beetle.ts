const stepsPerSecond = 1.65;
const legs = [
  { hipX: -26, hipY: 13, kneeX: -38, footX: -47, footY: 39 },
  { hipX: -9, hipY: 20, kneeX: -10, footX: -15, footY: 51 },
  { hipX: 9, hipY: 14, kneeX: 21, footX: 29, footY: 39 },
];

export function createBeetlePainter() {
  const shell = new Path2D(`M -53 0 C -42 -6 -37 -24 -20 -27
    C -6 -32 11 -23 18 -13 Q 24 0 18 13 C 11 23 -6 32 -20 27
    C -37 24 -42 6 -53 0 Z`);
  const head = new Path2D(`M 10 -12 C 24 -24 42 -20 49 -10 Q 57 0 49 10
    C 42 20 24 24 10 12 Q 17 0 10 -12 Z`);
  const ribs = new Path2D(`M -37 -13 Q -29 0 -37 13 M -26 -21 Q -13 0 -26 21
    M -11 -25 Q 4 0 -11 25 M 3 -22 Q 16 0 3 22`);
  const tail = new Path2D(`M -40 -7 C -51 -3 -59 -9 -66 -6
    Q -72 -4 -76 1 Q -66 -1 -61 4 C -52 9 -46 7 -39 7 Z`);

  return function paintBeetle(painter: CanvasRenderingContext2D, elapsed: number) {
    const breathing = Math.sin(elapsed * stepsPerSecond * 2 * Math.PI);
    painter.lineCap = "round";
    painter.lineJoin = "round";

    // Neighboring legs and opposite pairs use half a step of offset.
    for (const side of [-1, 1]) {
      painter.strokeStyle = side < 0 ? "#3d3d3d" : "#242424";
      painter.lineWidth = 5.1;
      legs.forEach(({ hipX, hipY, kneeX, footX, footY }, index) => {
        const phase = (elapsed * stepsPerSecond + (index + (side > 0 ? 1 : 0)) * 0.5) % 1;
        const swing = Math.max(0, (phase - 0.6) / 0.4);
        const stride = phase < 0.6 ? 1 - 2 * phase / 0.6 : -Math.cos(swing * Math.PI);
        const reach = footX + stride * 12;
        const lift = Math.sin(swing * Math.PI) * 9;

        painter.beginPath();
        painter.moveTo(hipX, side * hipY);
        painter.lineTo(kneeX + stride * 5, side * (footY - 13));
        painter.lineTo(reach, side * (footY - lift));
        painter.lineTo(reach + 5, side * (footY - lift + 1));
        painter.stroke();
      });
    }

    painter.save();
    painter.scale(1, 1 + breathing * 0.04);
    painter.fillStyle = "#565656";
    painter.fill(tail);

    const sheen = painter.createLinearGradient(-33, -22, 7, 24);
    sheen.addColorStop(0, "#525252");
    sheen.addColorStop(0.46, "#b0b0b0");
    sheen.addColorStop(0.58, "#8a8a8a");
    sheen.addColorStop(1, "#383838");
    painter.fillStyle = sheen;
    painter.fill(shell);
    painter.strokeStyle = "#343434";
    painter.lineWidth = 2.5;
    painter.stroke(shell);
    painter.stroke(ribs);

    painter.fillStyle = "#989898";
    painter.fill(head);
    painter.stroke(head);

    const blink = elapsed % 5.2;
    const eyeWidth = blink > 4.99 ? 1.4 : 7;
    painter.fillStyle = "#1c1c1c";
    painter.beginPath();
    painter.ellipse(36, 0, eyeWidth, 10, 0, 0, 2 * Math.PI);
    painter.fill();
    painter.fillStyle = "#f6f6f6";
    painter.beginPath();
    painter.ellipse(38, -3, eyeWidth * 0.36, 3.7, 0, 0, 2 * Math.PI);
    painter.fill();

    for (const side of [-1, 1]) {
      const tipY = side * (27 + breathing * 3);
      painter.strokeStyle = "#373737";
      painter.lineWidth = 3.6;
      painter.beginPath();
      painter.moveTo(42, side * 12);
      painter.quadraticCurveTo(58, side * 16, 65, tipY);
      painter.stroke();
      painter.fillStyle = "#515151";
      painter.beginPath();
      painter.arc(65, tipY, 3.7, 0, 2 * Math.PI);
      painter.fill();
    }
    painter.restore();
  };
}
