// Module ID: 16224
// Function ID: 16225
// Name: ProfileEmbedShareButtonMobileExperiment
// Dependencies: [1456, 2]
// Exports: useIsProfileEmbedShareButtonMobileEnabled

// Module 16224 (ProfileEmbedShareButtonMobileExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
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
