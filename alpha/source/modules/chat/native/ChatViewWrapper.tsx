// Module ID: 11640
// Function ID: 11641
// Name: ChatViewWrapper
// Dependencies: [11641, 11642, 11662, 2]

// Module 11640 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11642 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11662 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11641 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
