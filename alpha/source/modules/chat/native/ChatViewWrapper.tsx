// Module ID: 11613
// Function ID: 11614
// Name: ChatViewWrapper
// Dependencies: [11614, 11615, 11631, 2]

// Module 11613 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11615 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11631 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11614 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
