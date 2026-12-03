// Module ID: 5693
// Function ID: 5694
// Name: useFontScale
// Dependencies: [19, 1499, 1501, 2]
// Exports: getFontScale, useFontScale

// Module 5693 (useFontScale)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1501 */;
import react from "react" /* 19 */;
import DimensionsStore from "DimensionsStore" /* 1499 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/screen/native/useFontScale.tsx");

export function getFontScale() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  return DimensionsStore.getState().byAppEntry[str].fontScale;
}
export function useFontScale() {
  const obj = AppEntryKeyContext;
  const appEntryKey = obj.useAppEntryKey();
  const items = [appEntryKey];
  return DimensionsStore(react.useCallback((arg0) => arg0.byAppEntry[appEntryKey].fontScale, items));
}
