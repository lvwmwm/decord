// Module ID: 13480
// Function ID: 13481
// Name: openCustomKeyboard
// Dependencies: [1507, 7571, 5992, 13474, 2]
// Exports: default

// Module 13480 (openCustomKeyboard)
import KeyboardUIStore from "KeyboardUIStore" /* 1507 */;
import PortalKeyboardUIStore from "PortalKeyboardUIStore" /* 5992 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7571 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13474 */;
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
