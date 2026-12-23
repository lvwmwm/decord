// Module ID: 21470
// Function ID: 21471
// Name: MobileLandscapeExperiment
// Dependencies: [1456, 2]
// Exports: getIsMobileLandscapeEnabled

// Module 21470 (MobileLandscapeExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-mobile-landscape", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/device/experiments/MobileLandscapeExperiment.tsx");

export function getIsMobileLandscapeEnabled(location) {
  const obj = { location };
  return config.getConfig(obj).enabled;
}
