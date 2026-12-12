// Module ID: 9966
// Function ID: 9967
// Name: useIsScreenLandscape
// Dependencies: [19, 1501, 1503, 2]
// Exports: getIsScreenLandscape, useIsScreenLandscape

// Module 9966 (useIsScreenLandscape)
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
