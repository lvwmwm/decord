// Module ID: 6867
// Function ID: 6868
// Name: useCustomKeyboardHeight
// Dependencies: [1506, 1507, 2]
// Exports: default, getCustomKeyboardHeight

// Module 6867 (useCustomKeyboardHeight)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1506 */;
import KeyboardUIStoreDefault from "KeyboardUIStore" /* 1507 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/keyboard/native/useCustomKeyboardHeight.tsx");

export default function useCustomKeyboardHeight() {
  const obj = AppEntryKeyContext;
  let closure_0 = obj.useAppEntryKey();
  return KeyboardUIStoreDefault((arg0) => arg0.byAppEntry[closure_0].customKeyboardHeight);
};
export function getCustomKeyboardHeight(appEntryKey) {
  let DEFAULT_APP_ENTRY_KEY = appEntryKey;
  if (appEntryKey === undefined) {
    DEFAULT_APP_ENTRY_KEY = AppEntryKeyContext.DEFAULT_APP_ENTRY_KEY;
  }
  const obj = KeyboardUIStoreDefault;
  return obj.getState().byAppEntry[DEFAULT_APP_ENTRY_KEY].customKeyboardHeight;
}
