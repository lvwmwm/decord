// Module ID: 19249
// Function ID: 19250
// Name: conjurePageVisibility
// Dependencies: [2125, 1071, 2]
// Exports: isPageHidden, subscribePageVisibility

// Module 19249 (conjurePageVisibility)
import Constants from "Constants" /* 1071 */;
import AppStateStore_mod from "AppStateStore" /* 2125 */;
import size from "module_2" /* 2 */;

let AppStateStore = AppStateStore_mod;
const AppStates = Constants.AppStates;
const result = size.fileFinishedImporting("modules/conjure/shared/conjurePageVisibility.native.tsx");

export function isPageHidden() {
  return AppStateStore.getState() !== AppStates.ACTIVE;
}
export function subscribePageVisibility(flushIfHidden) {
  AppStateStore = flushIfHidden;
  AppStateStore.addChangeListener(flushIfHidden);
  return () => AppStateStore.removeChangeListener(flushIfHidden);
}
