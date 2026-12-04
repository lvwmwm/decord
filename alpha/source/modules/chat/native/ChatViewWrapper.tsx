// Module ID: 11514
// Function ID: 11515
// Name: ChatViewWrapper
// Dependencies: [11515, 11516, 11532, 2]

// Module 11514 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11516 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11532 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11515 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
