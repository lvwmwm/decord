// Module ID: 15779
// Function ID: 15780
// Name: openShopThisLookActionSheet
// Dependencies: [5671, 15780, 2125, 2]
// Exports: openShopThisLookActionSheet

// Module 15779 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15780, dependencyMap.paths), c3, arg0, "stack");
}
