// Module ID: 11447
// Function ID: 11448
// Name: ChatViewWrapper
// Dependencies: [11448, 11449, 11465, 2]

// Module 11447 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11449 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11465 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11448 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
