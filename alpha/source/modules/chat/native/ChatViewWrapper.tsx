// Module ID: 12280
// Function ID: 12281
// Name: ChatViewWrapper
// Dependencies: [12281, 12282, 12388, 2]

// Module 12280 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12282 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12388 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12281 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
