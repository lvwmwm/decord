// Module ID: 18006
// Function ID: 18007
// Name: AnimatedAssetAndroidMaskedVideoExperiment
// Dependencies: [1453, 2]
// Exports: useIsAnimatedAssetAndroidMaskedVideoEnabled

// Module 18006 (AnimatedAssetAndroidMaskedVideoExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-animated-asset-android-masked-video", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/design/AnimatedAssetAndroidMaskedVideoExperiment.tsx");

export function useIsAnimatedAssetAndroidMaskedVideoEnabled(AnimatedAsset) {
  const obj = { location: AnimatedAsset };
  return closure_0.useConfig(obj).enabled;
}
