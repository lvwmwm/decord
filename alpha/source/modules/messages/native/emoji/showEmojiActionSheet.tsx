// Module ID: 11478
// Function ID: 11479
// Name: showEmojiActionSheet
// Dependencies: [5736, 11479, 2127, 2]
// Exports: default

// Module 11478 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11479, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
