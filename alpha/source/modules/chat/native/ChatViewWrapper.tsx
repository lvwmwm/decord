// Module ID: 12138
// Function ID: 12139
// Name: ChatViewWrapper
// Dependencies: [12139, 12140, 12162, 2]

// Module 12138 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12140 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12162 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12139 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
