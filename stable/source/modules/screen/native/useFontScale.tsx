// Module ID: 5731
// Function ID: 5732
// Name: useFontScale
// Dependencies: [19, 1500, 1502, 2]
// Exports: getFontScale, useFontScale

// Module 5731 (useFontScale)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1502 */;
import react from "react" /* 19 */;
import DimensionsStore from "DimensionsStore" /* 1500 */;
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
