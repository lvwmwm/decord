// Module ID: 10909
// Function ID: 10910
// Name: showEmojiActionSheet
// Dependencies: [5581, 10910, 2123, 2]
// Exports: default

// Module 10909 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(10910, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
