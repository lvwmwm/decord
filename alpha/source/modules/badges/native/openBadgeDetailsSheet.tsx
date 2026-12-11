// Module ID: 14021
// Function ID: 14022
// Name: openBadgeDetailsSheet
// Dependencies: [5671, 14022, 2125, 2]
// Exports: openBadgeDetailsSheet

// Module 14021 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14022, dependencyMap.paths), c3, arg0);
}
