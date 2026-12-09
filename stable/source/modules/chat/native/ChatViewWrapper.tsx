// Module ID: 11868
// Function ID: 11869
// Name: ChatViewWrapper
// Dependencies: [11869, 11870, 11885, 2]

// Module 11868 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11870 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11885 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11869 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
