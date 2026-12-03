// Module ID: 10217
// Function ID: 10218
// Name: UserProfileWYSIWYGEditingExperiment
// Dependencies: [1453, 2]
// Exports: getIsEligibleForUserProfileWYSIWYGEditing, useIsEligibleForUserProfileWYSIWYGEditing

// Module 10217 (UserProfileWYSIWYGEditingExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-03-wysiwyg-user-profile-editing", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/UserProfileWYSIWYGEditingExperiment.tsx");

export function useIsEligibleForUserProfileWYSIWYGEditing(useOpenProfileSettings) {
  const obj = { location: useOpenProfileSettings };
  return closure_0.useConfig(obj).enabled;
}
export function getIsEligibleForUserProfileWYSIWYGEditing(location) {
  const obj = { location };
  return closure_0.getConfig(obj).enabled;
}
