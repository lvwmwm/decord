// Module ID: 12016
// Function ID: 12017
// Name: ChatViewWrapper
// Dependencies: [12017, 12018, 12038, 2]

// Module 12016 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12018 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12038 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12017 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
