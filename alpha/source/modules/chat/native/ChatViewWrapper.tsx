// Module ID: 11973
// Function ID: 11974
// Name: ChatViewWrapper
// Dependencies: [11974, 11975, 11995, 2]

// Module 11973 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11975 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11995 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11974 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
