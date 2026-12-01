// Module ID: 11810
// Function ID: 11811
// Name: ChatViewWrapper
// Dependencies: [11811, 11812, 11827, 2]

// Module 11810 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11812 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11827 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11811 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
