// Module ID: 10975
// Function ID: 10976
// Name: showEmojiActionSheet
// Dependencies: [5645, 10976, 2124, 2]
// Exports: default

// Module 10975 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(10976, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
