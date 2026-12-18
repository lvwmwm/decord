// Module ID: 14162
// Function ID: 14163
// Name: openBadgeDetailsSheet
// Dependencies: [5764, 14163, 2127, 2]
// Exports: openBadgeDetailsSheet

// Module 14162 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14163, dependencyMap.paths), c3, arg0);
}
