// Module ID: 6651
// Function ID: 6652
// Name: useKeyboardDuration
// Dependencies: [1502, 1381, 1503, 2]
// Exports: getKeyboardDuration

// Module 6651 (useKeyboardDuration)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AppEntryKeyContext from "AppEntryKeyContext" /* 1502 */;
import KeyboardUIStoreDefault from "KeyboardUIStore" /* 1503 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/keyboard/native/useKeyboardDuration.tsx");

export function getKeyboardDuration() {
  let DEFAULT_APP_ENTRY_KEY = arg0;
  if (arg0 === undefined) {
    DEFAULT_APP_ENTRY_KEY = AppEntryKeyContext.DEFAULT_APP_ENTRY_KEY;
  }
  let num = 300;
  const obj = PlatformUtils;
  if (!obj.isAndroid()) {
    const obj2 = KeyboardUIStoreDefault;
    num = obj2.getState().byAppEntry[DEFAULT_APP_ENTRY_KEY].keyboardDuration;
  }
  return num;
}
