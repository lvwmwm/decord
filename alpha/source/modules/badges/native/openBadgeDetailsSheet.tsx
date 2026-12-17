// Module ID: 14139
// Function ID: 14140
// Name: openBadgeDetailsSheet
// Dependencies: [5755, 14140, 2127, 2]
// Exports: openBadgeDetailsSheet

// Module 14139 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14140, dependencyMap.paths), c3, arg0);
}
