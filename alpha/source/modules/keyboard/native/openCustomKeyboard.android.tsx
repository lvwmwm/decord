// Module ID: 12982
// Function ID: 12983
// Name: openCustomKeyboard
// Dependencies: [1504, 7402, 5827, 12977, 2]
// Exports: default

// Module 12982 (openCustomKeyboard)
import KeyboardUIStore from "KeyboardUIStore" /* 1504 */;
import PortalKeyboardUIStore from "PortalKeyboardUIStore" /* 5827 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7402 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 12977 */;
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
