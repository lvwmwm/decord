// Module ID: 11130
// Function ID: 11131
// Name: showEmojiActionSheet
// Dependencies: [5668, 11131, 2125, 2]
// Exports: default

// Module 11130 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11131, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
