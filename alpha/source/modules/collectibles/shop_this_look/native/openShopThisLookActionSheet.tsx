// Module ID: 16037
// Function ID: 16038
// Name: openShopThisLookActionSheet
// Dependencies: [5764, 16038, 2127, 2]
// Exports: openShopThisLookActionSheet

// Module 16037 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16038, dependencyMap.paths), c3, arg0, "stack");
}
