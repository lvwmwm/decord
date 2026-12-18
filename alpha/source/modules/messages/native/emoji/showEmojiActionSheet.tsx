// Module ID: 11270
// Function ID: 11271
// Name: showEmojiActionSheet
// Dependencies: [5764, 11271, 2127, 2]
// Exports: default

// Module 11270 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11271, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
