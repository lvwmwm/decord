// Module ID: 12132
// Function ID: 12133
// Name: ChatViewWrapper
// Dependencies: [12133, 12134, 12154, 2]

// Module 12132 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12134 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12154 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12133 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
