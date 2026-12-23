// Module ID: 12130
// Function ID: 12131
// Name: ChatViewWrapper
// Dependencies: [12131, 12132, 12152, 2]

// Module 12130 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12132 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12152 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12131 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
