// Module ID: 11515
// Function ID: 11516
// Name: ChatViewWrapper
// Dependencies: [11516, 11517, 11533, 2]

// Module 11515 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11517 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11533 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11516 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
