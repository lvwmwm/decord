// Module ID: 12155
// Function ID: 12156
// Name: ChatViewWrapper
// Dependencies: [12156, 12157, 12258, 2]

// Module 12155 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12157 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12258 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12156 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
