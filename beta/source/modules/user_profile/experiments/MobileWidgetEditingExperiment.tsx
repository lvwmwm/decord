// Module ID: 14920
// Function ID: 14921
// Name: MobileWidgetEditingExperiment
// Dependencies: [1454, 2]
// Exports: useIsMobileWidgetEditingEnabled, useIsMobileWidgetManaDragAndDropEnabled

// Module 14920 (MobileWidgetEditingExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-10-mobile-widget-editing", kind: "user", defaultConfig: { enabled: false, manaDragAndDrop: false }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: true, manaDragAndDrop: false } };
obj2[2] = { enabled: true, manaDragAndDrop: true };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/MobileWidgetEditingExperiment.tsx");

export function useIsMobileWidgetEditingEnabled(ProfileCustomizationSettingScreen) {
  const obj = { location: ProfileCustomizationSettingScreen };
  return closure_0.useConfig(obj).enabled;
}
export function useIsMobileWidgetManaDragAndDropEnabled(UserProfileWidgetGameDetailsReorderActionSheet) {
  const obj = { location: UserProfileWidgetGameDetailsReorderActionSheet };
  return closure_0.useConfig(obj).manaDragAndDrop;
}
