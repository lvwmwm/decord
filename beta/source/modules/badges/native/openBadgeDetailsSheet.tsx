// Module ID: 9933
// Function ID: 9934
// Name: openBadgeDetailsSheet
// Dependencies: [5315, 9934, 2121, 2]
// Exports: openBadgeDetailsSheet

// Module 9933 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(9934, dependencyMap.paths), c3, arg0);
}
