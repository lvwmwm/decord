// Module ID: 14102
// Function ID: 14103
// Name: openBadgeDetailsSheet
// Dependencies: [5740, 14103, 2126, 2]
// Exports: openBadgeDetailsSheet

// Module 14102 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14103, dependencyMap.paths), c3, arg0);
}
