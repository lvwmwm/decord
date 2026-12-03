// Module ID: 13159
// Function ID: 13160
// Name: useChatInputKeyboardOffset
// Dependencies: [1646, 6607, 5739, 1632, 5663, 575, 1380, 1630, 2]
// Exports: default

// Module 13159 (useChatInputKeyboardOffset)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1632 */;
import KeyboardChatScrollView from "KeyboardChatScrollView" /* 1646 */;
import useToken from "useToken" /* 5663 */;
import useKeyboardTypeDefault from "useKeyboardType" /* 5739 */;
import useCustomKeyboardHeightDefault from "useCustomKeyboardHeight" /* 6607 */;
import size from "module_2" /* 2 */;

let tmp;
const KeyboardTypes = tmp(1630);
const result = size.fileFinishedImporting("modules/chat_input/native/useChatInputKeyboardOffset.tsx");

export default function useChatInputKeyboardOffset() {
  const obj = KeyboardChatScrollView;
  const keyboardState = obj.useKeyboardState((height) => height.height);
  let tmp4 = useCustomKeyboardHeightDefault();
  const tmp5 = useKeyboardTypeDefault();
  const bottom = useSafeAreaInsetsDefault().bottom;
  const obj2 = useToken;
  const token = obj2.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const obj3 = PlatformUtils;
  if (obj3.isIOS()) {
    if (tmp5 === KeyboardTypes.KeyboardTypes.SYSTEM) {
      tmp4 = keyboardState;
    }
    const _Math = Math;
    const _Math2 = Math;
    return Math.max(0, tmp4 - Math.max(bottom, token));
  } else {
    return 0;
  }
};
