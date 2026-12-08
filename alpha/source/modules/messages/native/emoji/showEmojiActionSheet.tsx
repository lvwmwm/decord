// Module ID: 11073
// Function ID: 11074
// Name: showEmojiActionSheet
// Dependencies: [5620, 11074, 2124, 2]
// Exports: default

// Module 11073 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11074, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
