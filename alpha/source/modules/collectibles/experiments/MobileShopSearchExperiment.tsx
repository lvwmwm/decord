// Module ID: 18204
// Function ID: 18205
// Name: MobileShopSearchExperiment
// Dependencies: [1454, 2]
// Exports: useIsMobileShopSearchEnabled

// Module 18204 (MobileShopSearchExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-mobile-shop-search", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/collectibles/experiments/MobileShopSearchExperiment.tsx");

export function useIsMobileShopSearchEnabled(collectibles_shop_header, NO_EXPOSURE) {
  const obj = { location: collectibles_shop_header };
  return closure_0.useConfig(obj, NO_EXPOSURE).enabled;
}
