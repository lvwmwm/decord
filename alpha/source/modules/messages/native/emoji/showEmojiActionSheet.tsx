// Module ID: 11435
// Function ID: 11436
// Name: showEmojiActionSheet
// Dependencies: [5736, 11436, 2127, 2]
// Exports: default

// Module 11435 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11436, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
