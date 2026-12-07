// Module ID: 11063
// Function ID: 11064
// Name: showEmojiActionSheet
// Dependencies: [5617, 11064, 2124, 2]
// Exports: default

// Module 11063 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11064, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
