// Module ID: 11592
// Function ID: 11593
// Name: showEmojiActionSheet
// Dependencies: [5832, 11593, 2128, 2]
// Exports: default

// Module 11592 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11593, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
