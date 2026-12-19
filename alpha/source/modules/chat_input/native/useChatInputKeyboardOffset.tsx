// Module ID: 13689
// Function ID: 13690
// Name: useChatInputKeyboardOffset
// Dependencies: [1650, 6771, 5895, 1636, 5818, 575, 1382, 1634, 2]
// Exports: default

// Module 13689 (useChatInputKeyboardOffset)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import KeyboardChatScrollView from "KeyboardChatScrollView" /* 1650 */;
import useToken from "useToken" /* 5818 */;
import useKeyboardTypeDefault from "useKeyboardType" /* 5895 */;
import useCustomKeyboardHeightDefault from "useCustomKeyboardHeight" /* 6771 */;
import size from "module_2" /* 2 */;

let tmp;
const KeyboardTypes = tmp(1634);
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
