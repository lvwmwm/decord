// Module ID: 6063
// Function ID: 6064
// Name: perceptual_volume/PerceptualVolumeUtils
// Dependencies: [2]
// Exports: amplitudeToPerceptual, perceptualToAmplitude

// Module 6063 (perceptual_volume/PerceptualVolumeUtils)
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/perceptual_volume/PerceptualVolumeUtils.tsx");

export function perceptualToAmplitude(dependencyMap) {
  let num = arg1;
  if (arg1 === undefined) {
    num = 100;
  }
  if (0 === dependencyMap) {
    return 0;
  } else {
    let powResult;
    const result = dependencyMap / num;
    if (result < 1) {
      const _Math2 = Math;
      powResult = Math.pow(result, 2.8);
    } else {
      const _Math = Math;
      powResult = Math.pow(10, 6 * (result - 1) / 20);
    }
    return powResult * num;
  }
}
export function amplitudeToPerceptual(effectiveVolume) {
  let num = arg1;
  if (arg1 === undefined) {
    num = 100;
  }
  if (0 === effectiveVolume) {
    return 0;
  } else {
    let powResult;
    const result = effectiveVolume / num;
    if (result < 1) {
      const _Math2 = Math;
      powResult = Math.pow(result, 0.35714285714285715);
    } else {
      const _Math = Math;
      powResult = 20 * Math.log10(result) / 6 + 1;
    }
    return powResult * num;
  }
}
