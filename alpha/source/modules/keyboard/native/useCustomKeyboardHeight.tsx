// Module ID: 6607
// Function ID: 6608
// Name: useCustomKeyboardHeight
// Dependencies: [1501, 1502, 2]
// Exports: default, getCustomKeyboardHeight

// Module 6607 (useCustomKeyboardHeight)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1501 */;
import KeyboardUIStoreDefault from "KeyboardUIStore" /* 1502 */;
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
