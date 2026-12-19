// Module ID: 11133
// Function ID: 11134
// Name: conjurePageVisibility
// Dependencies: [2126, 1071, 2]
// Exports: isPageHidden, subscribePageVisibility

// Module 11133 (conjurePageVisibility)
import Constants from "Constants" /* 1071 */;
import AppStateStore_mod from "AppStateStore" /* 2126 */;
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
