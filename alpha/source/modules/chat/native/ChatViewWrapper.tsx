// Module ID: 11788
// Function ID: 11789
// Name: ChatViewWrapper
// Dependencies: [11789, 11790, 11810, 2]

// Module 11788 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11790 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11810 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11789 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
