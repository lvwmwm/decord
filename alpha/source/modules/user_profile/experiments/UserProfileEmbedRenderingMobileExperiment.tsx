// Module ID: 12330
// Function ID: 12331
// Name: UserProfileEmbedRenderingMobileExperiment
// Dependencies: [1456, 2]
// Exports: getIsUserProfileEmbedRenderingMobileEnabled

// Module 12330 (UserProfileEmbedRenderingMobileExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-11-profile-embed-rendering-mobile", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/UserProfileEmbedRenderingMobileExperiment.tsx");

export function getIsUserProfileEmbedRenderingMobileEnabled(Messages) {
  const obj = { location: Messages };
  return config.getConfig(obj).enabled;
}
