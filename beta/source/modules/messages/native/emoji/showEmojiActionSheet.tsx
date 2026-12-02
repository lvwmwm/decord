// Module ID: 9813
// Function ID: 9814
// Name: showEmojiActionSheet
// Dependencies: [5315, 9814, 2121, 2]
// Exports: default

// Module 9813 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(9814, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
