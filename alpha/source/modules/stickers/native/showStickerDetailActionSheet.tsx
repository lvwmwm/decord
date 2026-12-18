// Module ID: 11352
// Function ID: 11353
// Name: showStickerDetailActionSheet
// Dependencies: [5764, 11353, 2127, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11352 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11353, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
