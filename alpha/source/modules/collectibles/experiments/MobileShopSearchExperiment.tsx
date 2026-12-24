// Module ID: 18546
// Function ID: 18547
// Name: MobileShopSearchExperiment
// Dependencies: [1456, 2]
// Exports: useIsMobileShopSearchEnabled

// Module 18546 (MobileShopSearchExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-mobile-shop-search", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/collectibles/experiments/MobileShopSearchExperiment.tsx");

export function useIsMobileShopSearchEnabled(collectibles_shop_header, autoTrackExposure) {
  const obj = { location: collectibles_shop_header };
  return closure_0.useConfig(obj, autoTrackExposure).enabled;
}
