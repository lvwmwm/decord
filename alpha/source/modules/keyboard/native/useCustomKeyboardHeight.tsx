// Module ID: 6774
// Function ID: 6775
// Name: useCustomKeyboardHeight
// Dependencies: [1504, 1505, 2]
// Exports: default, getCustomKeyboardHeight

// Module 6774 (useCustomKeyboardHeight)
import AppEntryKeyContext from "AppEntryKeyContext" /* 1504 */;
import KeyboardUIStoreDefault from "KeyboardUIStore" /* 1505 */;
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
