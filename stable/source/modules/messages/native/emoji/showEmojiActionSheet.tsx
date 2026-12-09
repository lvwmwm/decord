// Module ID: 9814
// Function ID: 9815
// Name: showEmojiActionSheet
// Dependencies: [5315, 9815, 2121, 2]
// Exports: default

// Module 9814 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(9815, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
