// Module ID: 11065
// Function ID: 11066
// Name: showEmojiActionSheet
// Dependencies: [5619, 11066, 2124, 2]
// Exports: default

// Module 11065 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11066, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
