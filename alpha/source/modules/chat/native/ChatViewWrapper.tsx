// Module ID: 11604
// Function ID: 11605
// Name: ChatViewWrapper
// Dependencies: [11605, 11606, 11622, 2]

// Module 11604 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11606 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11622 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11605 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
