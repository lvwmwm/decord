// Module ID: 11239
// Function ID: 11240
// Name: showEmojiActionSheet
// Dependencies: [5740, 11240, 2126, 2]
// Exports: default

// Module 11239 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11240, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
