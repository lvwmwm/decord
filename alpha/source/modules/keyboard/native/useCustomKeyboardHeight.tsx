// Module ID: 6703
// Function ID: 6704
// Name: useCustomKeyboardHeight
// Dependencies: [1503, 1504, 2]
// Exports: default, getCustomKeyboardHeight

// Module 6703 (useCustomKeyboardHeight)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1503 */;
import KeyboardUIStoreDefault from "KeyboardUIStore" /* 1504 */;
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
