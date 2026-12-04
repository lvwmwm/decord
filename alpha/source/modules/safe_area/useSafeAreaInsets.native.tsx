// Module ID: 1633
// Function ID: 1634
// Name: useSafeAreaInsets
// Dependencies: [1502, 1634, 2]
// Exports: default, getSafeAreaInsets

// Module 1633 (useSafeAreaInsets)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1502 */;
import SafeAreaStoreDefault from "SafeAreaStore" /* 1634 */;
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
