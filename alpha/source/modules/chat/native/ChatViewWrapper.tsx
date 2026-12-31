// Module ID: 12269
// Function ID: 12270
// Name: ChatViewWrapper
// Dependencies: [12270, 12271, 12377, 2]

// Module 12269 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12271 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12377 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12270 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
