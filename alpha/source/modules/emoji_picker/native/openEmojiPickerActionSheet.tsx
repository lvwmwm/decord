// Module ID: 11365
// Function ID: 11366
// Name: openEmojiPickerActionSheet
// Dependencies: [1392, 10981, 5645, 11366, 2124, 2]
// Exports: openEmojiPickerActionSheet

// Module 11365 (openEmojiPickerActionSheet)
import EmojiConstants from "EmojiConstants" /* 1392 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import emojis_EmojiActionCreators from "emojis/EmojiActionCreators" /* 10981 */;
import size from "module_2" /* 2 */;

const EmojiInteractionPoint = EmojiConstants.EmojiInteractionPoint;
const EmojiPickerActionSheet = "EmojiPickerActionSheet";
let result = size.fileFinishedImporting("modules/emoji_picker/native/openEmojiPickerActionSheet.tsx");

export const EMOJI_PICKER_ACTION_SHEET_KEY = "EmojiPickerActionSheet";
export function openEmojiPickerActionSheet(arg0, stack) {
  const obj = emojis_EmojiActionCreators;
  const result = obj.initiateEmojiInteraction(EmojiInteractionPoint.EmojiPickerActionSheetOpened);
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(11366, dependencyMap.paths), EmojiPickerActionSheet, arg0, stack);
}
