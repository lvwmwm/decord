// Module ID: 11798
// Function ID: 11799
// Name: ChatViewWrapper
// Dependencies: [11799, 11800, 11820, 2]

// Module 11798 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11800 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11820 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11799 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
