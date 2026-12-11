// Module ID: 11690
// Function ID: 11691
// Name: ChatViewWrapper
// Dependencies: [11691, 11692, 11712, 2]

// Module 11690 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11692 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11712 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11691 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
