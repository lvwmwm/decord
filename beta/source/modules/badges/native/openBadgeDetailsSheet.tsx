// Module ID: 9875
// Function ID: 9876
// Name: openBadgeDetailsSheet
// Dependencies: [5258, 9876, 2121, 2]
// Exports: openBadgeDetailsSheet

// Module 9875 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(9876, dependencyMap.paths), c3, arg0);
}
