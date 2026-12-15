// Module ID: 11710
// Function ID: 11711
// Name: ChatViewWrapper
// Dependencies: [11711, 11712, 11732, 2]

// Module 11710 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11712 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11732 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11711 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
