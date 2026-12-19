// Module ID: 11517
// Function ID: 11518
// Name: showStickerDetailActionSheet
// Dependencies: [5736, 11518, 2127, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11517 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11518, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
