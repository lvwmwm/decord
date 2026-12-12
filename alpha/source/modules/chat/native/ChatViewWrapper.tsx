// Module ID: 11703
// Function ID: 11704
// Name: ChatViewWrapper
// Dependencies: [11704, 11705, 11725, 2]

// Module 11703 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11705 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11725 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11704 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
