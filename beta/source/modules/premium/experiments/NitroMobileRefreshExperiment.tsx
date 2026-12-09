// Module ID: 14015
// Function ID: 14016
// Name: NitroMobileRefreshExperiment
// Dependencies: [1454, 2]
// Exports: useIsNitroMobileRefreshEnabled

// Module 14015 (NitroMobileRefreshExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-nitro-mobile-refresh", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/NitroMobileRefreshExperiment.tsx");

export function useIsNitroMobileRefreshEnabled(PremiumMarketingPage) {
  const obj = { location: PremiumMarketingPage };
  return closure_0.useConfig(obj).enabled;
}
