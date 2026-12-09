// Module ID: 10908
// Function ID: 10909
// Name: showStickerDetailActionSheet
// Dependencies: [5315, 10909, 2121, 2]
// Exports: hideStickerDetailActionSheet, showStickerDetailActionSheet

// Module 10908 (showStickerDetailActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const sticker_detail_action_sheet = "sticker_detail_action_sheet";
const result = size.fileFinishedImporting("modules/stickers/native/showStickerDetailActionSheet.tsx");

export function hideStickerDetailActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(sticker_detail_action_sheet);
}
export function showStickerDetailActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10909, dependencyMap.paths), sticker_detail_action_sheet, arg0);
}
