// Module ID: 10976
// Function ID: 10977
// Name: showEmojiActionSheet
// Dependencies: [5645, 10977, 2124, 2]
// Exports: default

// Module 10976 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(10977, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
