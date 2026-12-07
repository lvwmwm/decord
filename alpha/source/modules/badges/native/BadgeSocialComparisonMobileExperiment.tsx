// Module ID: 13964
// Function ID: 13965
// Name: BadgeSocialComparisonMobileExperiment
// Dependencies: [1454, 2]
// Exports: useBadgeSocialComparisonMobileEnabled

// Module 13964 (BadgeSocialComparisonMobileExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-badge-social-comparison-mobile", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/badges/native/BadgeSocialComparisonMobileExperiment.tsx");

export function useBadgeSocialComparisonMobileEnabled(location) {
  const obj = { location: location.location };
  return closure_0.useConfig(obj).enabled;
}
