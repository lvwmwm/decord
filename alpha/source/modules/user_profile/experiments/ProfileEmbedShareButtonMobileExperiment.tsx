// Module ID: 15646
// Function ID: 15647
// Name: ProfileEmbedShareButtonMobileExperiment
// Dependencies: [1454, 2]
// Exports: useIsProfileEmbedShareButtonMobileEnabled

// Module 15646 (ProfileEmbedShareButtonMobileExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-11-profile-embed-share-button-mobile", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/ProfileEmbedShareButtonMobileExperiment.tsx");

export default apexExperiment;
export function useIsProfileEmbedShareButtonMobileEnabled(UserProfileOverflowMenu) {
  const obj = { location: UserProfileOverflowMenu };
  return apexExperiment.useConfig(obj).enabled;
}
