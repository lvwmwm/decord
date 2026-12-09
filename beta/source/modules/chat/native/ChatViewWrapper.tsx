// Module ID: 11606
// Function ID: 11607
// Name: ChatViewWrapper
// Dependencies: [11607, 11608, 11624, 2]

// Module 11606 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11608 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11624 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11607 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
