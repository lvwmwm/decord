// Module ID: 11819
// Function ID: 11820
// Name: ChatViewWrapper
// Dependencies: [11820, 11821, 11841, 2]

// Module 11819 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11821 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11841 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11820 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
