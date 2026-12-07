// Module ID: 15649
// Function ID: 15650
// Name: openShopThisLookActionSheet
// Dependencies: [5617, 15650, 2124, 2]
// Exports: openShopThisLookActionSheet

// Module 15649 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15650, dependencyMap.paths), c3, arg0, "stack");
}
