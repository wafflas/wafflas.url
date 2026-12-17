export type WaffleLook = {
  ascii: boolean;
  cellSize: number;
  cellAspect: number;
  contrast: number;
  edgeContrast: number;
  exposure: number;
  environmentIntensity: number;
  roughness: number;
  scale: number;
  yOffset: number;
  fov: number;
  cameraDistance: number;
  autoRotateSpeed: number;
  invert: boolean;
};

/** Current production look — tweak via the home control panel. */
export const defaultWaffleLook: WaffleLook = {
  ascii: true,
  cellSize: 3.5,
  cellAspect: 0.6,
  contrast: 2.25,
  edgeContrast: 1.7,
  exposure: 0.85,
  environmentIntensity: 0.55,
  roughness: -1,
  scale: 3.6,
  yOffset: -0.3,
  fov: 65,
  cameraDistance: 4.2,
  autoRotateSpeed: 2,
  invert: false,
};
