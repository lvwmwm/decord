// Module ID: 11026
// Function ID: 11027
// Name: showEmojiActionSheet
// Dependencies: [5616, 11027, 2124, 2]
// Exports: default

// Module 11026 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11027, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
