// Module ID: 10157
// Function ID: 10158
// Name: useIsScreenLandscape
// Dependencies: [19, 1504, 1506, 2]
// Exports: getIsScreenLandscape, useIsScreenLandscape

// Module 10157 (useIsScreenLandscape)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1506 */;
import react from "react" /* 19 */;
import DimensionsStore from "DimensionsStore" /* 1504 */;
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
