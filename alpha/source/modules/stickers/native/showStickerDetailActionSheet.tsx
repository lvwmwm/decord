// Module ID: 11212
// Function ID: 11213
// Name: showStickerDetailActionSheet
// Dependencies: [5668, 11213, 2125, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11212 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11213, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
