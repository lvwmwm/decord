// Module ID: 11155
// Function ID: 11156
// Name: showStickerDetailActionSheet
// Dependencies: [5620, 11156, 2124, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11155 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11156, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
