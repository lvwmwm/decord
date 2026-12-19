// Module ID: 14230
// Function ID: 14231
// Name: openBadgeDetailsSheet
// Dependencies: [5736, 14231, 2127, 2]
// Exports: openBadgeDetailsSheet

// Module 14230 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14231, dependencyMap.paths), c3, arg0);
}
