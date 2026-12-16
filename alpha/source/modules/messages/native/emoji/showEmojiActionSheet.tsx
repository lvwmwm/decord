// Module ID: 11237
// Function ID: 11238
// Name: showEmojiActionSheet
// Dependencies: [5740, 11238, 2126, 2]
// Exports: default

// Module 11237 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11238, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
