// Module ID: 11678
// Function ID: 11679
// Name: ChatViewWrapper
// Dependencies: [11679, 11680, 11700, 2]

// Module 11678 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11680 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11700 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11679 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
