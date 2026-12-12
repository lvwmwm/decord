// Module ID: 11236
// Function ID: 11237
// Name: showStickerDetailActionSheet
// Dependencies: [5671, 11237, 2125, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11236 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11237, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
