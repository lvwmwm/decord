// Module ID: 18472
// Function ID: 18473
// Name: AnimatedAssetAndroidMaskedVideoExperiment
// Dependencies: [1456, 2]
// Exports: useIsAnimatedAssetAndroidMaskedVideoEnabled

// Module 18472 (AnimatedAssetAndroidMaskedVideoExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-animated-asset-android-masked-video", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/design/AnimatedAssetAndroidMaskedVideoExperiment.tsx");

export function useIsAnimatedAssetAndroidMaskedVideoEnabled(AnimatedAsset) {
  const obj = { location: AnimatedAsset };
  return closure_0.useConfig(obj).enabled;
}
