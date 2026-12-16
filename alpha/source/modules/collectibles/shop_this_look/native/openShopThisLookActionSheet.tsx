// Module ID: 15875
// Function ID: 15876
// Name: openShopThisLookActionSheet
// Dependencies: [5740, 15876, 2126, 2]
// Exports: openShopThisLookActionSheet

// Module 15875 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15876, dependencyMap.paths), c3, arg0, "stack");
}
