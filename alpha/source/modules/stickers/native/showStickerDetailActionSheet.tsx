// Module ID: 11058
// Function ID: 11059
// Name: showStickerDetailActionSheet
// Dependencies: [5645, 11059, 2124, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 11058 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11059, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
