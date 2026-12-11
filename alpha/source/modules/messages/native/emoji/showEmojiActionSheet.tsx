// Module ID: 11141
// Function ID: 11142
// Name: showEmojiActionSheet
// Dependencies: [5671, 11142, 2125, 2]
// Exports: default

// Module 11141 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11142, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
