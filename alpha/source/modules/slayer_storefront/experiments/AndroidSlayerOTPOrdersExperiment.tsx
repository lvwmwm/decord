// Module ID: 10508
// Function ID: 10509
// Name: AndroidSlayerOTPOrdersExperiment
// Dependencies: [1453, 2193, 2]
// Exports: useIsAndroidSlayerOTPOrdersEnabled

// Module 10508 (AndroidSlayerOTPOrdersExperiment)
import BillingPlatformUtils from "BillingPlatformUtils" /* 2193 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-11-android-slayer-storefront-otp-orders", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
let closure_2 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/slayer_storefront/experiments/AndroidSlayerOTPOrdersExperiment.tsx");

export function useIsAndroidSlayerOTPOrdersEnabled(SocialLayerStorefrontGiftModal) {
  const obj = BillingPlatformUtils;
  let enabled = obj.isGooglePlayBillingSupported();
  const obj2 = { location: SocialLayerStorefrontGiftModal };
  if (enabled) {
    enabled = closure_2.useConfig(obj2, { autoTrackExposure: enabled }).enabled;
  }
  return enabled;
}
