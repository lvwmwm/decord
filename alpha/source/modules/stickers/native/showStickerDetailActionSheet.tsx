// Module ID: 11319
// Function ID: 11320
// Name: showStickerDetailActionSheet
// Dependencies: [5740, 11320, 2126, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11319 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11320, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
