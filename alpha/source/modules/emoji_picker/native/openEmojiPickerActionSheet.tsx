// Module ID: 11297
// Function ID: 11298
// Name: openEmojiPickerActionSheet
// Dependencies: [1391, 10914, 5581, 11298, 2123, 2]
// Exports: openEmojiPickerActionSheet

// Module 11297 (openEmojiPickerActionSheet)
import EmojiConstants from "EmojiConstants" /* 1391 */;
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import emojis_EmojiActionCreators from "emojis/EmojiActionCreators" /* 10914 */;
import size from "module_2" /* 2 */;

const EmojiInteractionPoint = EmojiConstants.EmojiInteractionPoint;
const EmojiPickerActionSheet = "EmojiPickerActionSheet";
let result = size.fileFinishedImporting("modules/emoji_picker/native/openEmojiPickerActionSheet.tsx");

export const EMOJI_PICKER_ACTION_SHEET_KEY = "EmojiPickerActionSheet";
export function openEmojiPickerActionSheet(arg0, stack) {
  const obj = emojis_EmojiActionCreators;
  const result = obj.initiateEmojiInteraction(EmojiInteractionPoint.EmojiPickerActionSheetOpened);
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(11298, dependencyMap.paths), EmojiPickerActionSheet, arg0, stack);
}
