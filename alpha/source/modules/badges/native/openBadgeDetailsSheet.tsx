// Module ID: 14395
// Function ID: 14396
// Name: openBadgeDetailsSheet
// Dependencies: [5834, 14396, 2128, 2]
// Exports: openBadgeDetailsSheet

// Module 14395 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14396, dependencyMap.paths), c3, arg0);
}
