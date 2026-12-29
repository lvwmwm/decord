// Module ID: 12137
// Function ID: 12138
// Name: ChatViewWrapper
// Dependencies: [12138, 12139, 12240, 2]

// Module 12137 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12139 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12240 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12138 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
