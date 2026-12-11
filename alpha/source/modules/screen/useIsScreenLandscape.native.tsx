// Module ID: 9959
// Function ID: 9960
// Name: useIsScreenLandscape
// Dependencies: [19, 1501, 1503, 2]
// Exports: getIsScreenLandscape, useIsScreenLandscape

// Module 9959 (useIsScreenLandscape)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1503 */;
import react from "react" /* 19 */;
import DimensionsStore from "DimensionsStore" /* 1501 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/screen/useIsScreenLandscape.native.tsx");

export function getIsScreenLandscape() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  return DimensionsStore.getState().byAppEntry[str].screenIsLandscape;
}
export function useIsScreenLandscape() {
  const obj = AppEntryKeyContext;
  const appEntryKey = obj.useAppEntryKey();
  const items = [appEntryKey];
  return DimensionsStore(react.useCallback((arg0) => arg0.byAppEntry[appEntryKey].screenIsLandscape, items));
}
