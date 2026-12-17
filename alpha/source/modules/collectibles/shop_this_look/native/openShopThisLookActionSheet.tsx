// Module ID: 15913
// Function ID: 15914
// Name: openShopThisLookActionSheet
// Dependencies: [5755, 15914, 2127, 2]
// Exports: openShopThisLookActionSheet

// Module 15913 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15914, dependencyMap.paths), c3, arg0, "stack");
}
