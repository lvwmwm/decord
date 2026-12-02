// Module ID: 11867
// Function ID: 11868
// Name: ChatViewWrapper
// Dependencies: [11868, 11869, 11884, 2]

// Module 11867 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11869 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11884 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11868 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
