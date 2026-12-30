// Module ID: 11697
// Function ID: 11698
// Name: showStickerDetailActionSheet
// Dependencies: [5835, 11698, 2128, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11697 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11698, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
