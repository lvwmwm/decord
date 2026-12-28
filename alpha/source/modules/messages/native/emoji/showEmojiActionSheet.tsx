// Module ID: 11598
// Function ID: 11599
// Name: showEmojiActionSheet
// Dependencies: [5834, 11599, 2128, 2]
// Exports: default

// Module 11598 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11599, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
