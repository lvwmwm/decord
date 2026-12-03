// Module ID: 15452
// Function ID: 15453
// Name: openShopThisLookActionSheet
// Dependencies: [5581, 15453, 2123, 2]
// Exports: openShopThisLookActionSheet

// Module 15452 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15453, dependencyMap.paths), c3, arg0, "stack");
}
