// Module ID: 11786
// Function ID: 11787
// Name: ChatViewWrapper
// Dependencies: [11787, 11788, 11808, 2]

// Module 11786 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11788 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11808 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11787 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
