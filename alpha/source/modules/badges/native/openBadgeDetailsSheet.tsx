// Module ID: 14004
// Function ID: 14005
// Name: openBadgeDetailsSheet
// Dependencies: [5668, 14005, 2125, 2]
// Exports: openBadgeDetailsSheet

// Module 14004 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14005, dependencyMap.paths), c3, arg0);
}
