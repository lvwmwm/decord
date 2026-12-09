// Module ID: 11092
// Function ID: 11093
// Name: showEmojiActionSheet
// Dependencies: [5634, 11093, 2125, 2]
// Exports: default

// Module 11092 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11093, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
