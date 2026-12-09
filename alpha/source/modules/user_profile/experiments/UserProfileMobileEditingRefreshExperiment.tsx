// Module ID: 16476
// Function ID: 16477
// Name: UserProfileMobileEditingRefreshExperiment
// Dependencies: [1453, 2]
// Exports: useUserProfileEditingRefreshConfig

// Module 16476 (UserProfileMobileEditingRefreshExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-11-user-profile-mobile-editing-refresh", kind: "user", defaultConfig: { enabled: false, defaultSection: "content" }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: true, defaultSection: "content" } };
obj2[2] = { enabled: true, defaultSection: "styles" };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/UserProfileMobileEditingRefreshExperiment.tsx");

export function useUserProfileEditingRefreshConfig(ProfileCustomizationSettingScreenExperimentWrapper) {
  const obj = { location: ProfileCustomizationSettingScreenExperimentWrapper };
  return closure_0.useConfig(obj);
}
