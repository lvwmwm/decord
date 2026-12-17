// Module ID: 11641
// Function ID: 11642
// Name: openEmojiPickerActionSheet
// Dependencies: [1394, 11254, 5755, 11642, 2127, 2]
// Exports: openEmojiPickerActionSheet

// Module 11641 (openEmojiPickerActionSheet)
import EmojiConstants from "EmojiConstants" /* 1394 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import emojis_EmojiActionCreators from "emojis/EmojiActionCreators" /* 11254 */;
import size from "module_2" /* 2 */;

const EmojiInteractionPoint = EmojiConstants.EmojiInteractionPoint;
const EmojiPickerActionSheet = "EmojiPickerActionSheet";
let result = size.fileFinishedImporting("modules/emoji_picker/native/openEmojiPickerActionSheet.tsx");

export const EMOJI_PICKER_ACTION_SHEET_KEY = "EmojiPickerActionSheet";
export function openEmojiPickerActionSheet(arg0, stack) {
  const obj = emojis_EmojiActionCreators;
  const result = obj.initiateEmojiInteraction(EmojiInteractionPoint.EmojiPickerActionSheetOpened);
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(11642, dependencyMap.paths), EmojiPickerActionSheet, arg0, stack);
}
