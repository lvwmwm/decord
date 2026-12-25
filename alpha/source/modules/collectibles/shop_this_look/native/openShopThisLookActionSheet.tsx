// Module ID: 16240
// Function ID: 16241
// Name: openShopThisLookActionSheet
// Dependencies: [5834, 16241, 2128, 2]
// Exports: openShopThisLookActionSheet

// Module 16240 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16241, dependencyMap.paths), c3, arg0, "stack");
}
