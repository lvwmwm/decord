// Module ID: 13216
// Function ID: 13217
// Name: openCustomKeyboard
// Dependencies: [1506, 7493, 5915, 13210, 2]
// Exports: default

// Module 13216 (openCustomKeyboard)
import KeyboardUIStore from "KeyboardUIStore" /* 1506 */;
import PortalKeyboardUIStore from "PortalKeyboardUIStore" /* 5915 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7493 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13210 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/keyboard/native/openCustomKeyboard.android.tsx");

export default function openCustomKeyboard(secondaryTextFieldRef) {
  let keyboardParams;
  let ref;
  let ref2;
  ({ channelId: require, chatInputRef: importDefault, chatInputNativeRef: dependencyMap, keyboardParams } = secondaryTextFieldRef);
  secondaryTextFieldRef = secondaryTextFieldRef.secondaryTextFieldRef;
  let obj = KeyboardUIStore;
  obj.setKeyboardType(keyboardParams);
  let obj2 = RunAfterInteractionsUtils;
  obj2.runAfterInteractions(() => {
    const current = importDefault.current;
    current.blur();
    const tmp = importDefault;
    if (secondaryTextFieldRef != null) {
      const current2 = secondaryTextFieldRef.current;
      if (current2 != null) {
        current2.blur();
      }
    }
    const obj = PortalKeyboardUIStore;
    obj.openPortalKeyboard(keyboardParams.type, require, tmp);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.openCustomKeyboard(dependencyMap.current);
  });
};
