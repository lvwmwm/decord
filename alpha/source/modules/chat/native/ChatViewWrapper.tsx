// Module ID: 12136
// Function ID: 12137
// Name: ChatViewWrapper
// Dependencies: [12137, 12138, 12160, 2]

// Module 12136 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12138 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12160 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12137 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
