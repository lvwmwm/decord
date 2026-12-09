// Module ID: 1634
// Function ID: 1635
// Name: useSafeAreaInsets
// Dependencies: [1503, 1635, 2]
// Exports: default, getSafeAreaInsets

// Module 1634 (useSafeAreaInsets)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1503 */;
import SafeAreaStoreDefault from "SafeAreaStore" /* 1635 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/safe_area/useSafeAreaInsets.native.tsx");

export default function useSafeAreaInsets() {
  const obj = AppEntryKeyContext;
  let closure_0 = obj.useAppEntryKey();
  return SafeAreaStoreDefault((arg0) => arg0.byAppEntry[closure_0].safeAreaInsets);
};
export function getSafeAreaInsets(DEFAULT_APP_ENTRY_KEY) {
  if (DEFAULT_APP_ENTRY_KEY === undefined) {
    DEFAULT_APP_ENTRY_KEY = AppEntryKeyContext.DEFAULT_APP_ENTRY_KEY;
  }
  const obj = SafeAreaStoreDefault;
  return obj.getState().byAppEntry[DEFAULT_APP_ENTRY_KEY].safeAreaInsets;
}
