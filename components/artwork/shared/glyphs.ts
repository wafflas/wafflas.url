export const asciiGlyphs = " .:-=+*#%@";

export function paintAsciiGrid(
  context: CanvasRenderingContext2D,
  sample: CanvasRenderingContext2D,
  bounds: { left: number; top: number; width: number; height: number },
) {
  const { width: columns, height: rows } = sample.canvas;
  const { data } = sample.getImageData(0, 0, columns, rows);
  const cellWidth = bounds.width / columns;
  const cellHeight = bounds.height / rows;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const pixel = (row * columns + column) * 4;
      const coverage = data[pixel + 3] / 255;
      const density = (1 - data[pixel] / 255) * coverage;
      const glyph = asciiGlyphs[Math.round(density * (asciiGlyphs.length - 1))];
      if (glyph === " ") continue;
      context.fillText(
        glyph,
        bounds.left + (column + 0.5) * cellWidth,
        bounds.top + (row + 0.5) * cellHeight,
      );
    }
  }
}
