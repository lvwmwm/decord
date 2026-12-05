// Module ID: 11567
// Function ID: 11568
// Name: ChatViewWrapper
// Dependencies: [11568, 11569, 11585, 2]

// Module 11567 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11569 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11585 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11568 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
