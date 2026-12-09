// Module ID: 13964
// Function ID: 13965
// Name: openBadgeDetailsSheet
// Dependencies: [5634, 13965, 2125, 2]
// Exports: openBadgeDetailsSheet

// Module 13964 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13965, dependencyMap.paths), c3, arg0);
}
