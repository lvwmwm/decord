// Module ID: 16098
// Function ID: 16099
// Name: openShopThisLookActionSheet
// Dependencies: [5736, 16099, 2127, 2]
// Exports: openShopThisLookActionSheet

// Module 16098 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16099, dependencyMap.paths), c3, arg0, "stack");
}
