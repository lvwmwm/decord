// Module ID: 14100
// Function ID: 14101
// Name: openBadgeDetailsSheet
// Dependencies: [5740, 14101, 2126, 2]
// Exports: openBadgeDetailsSheet

// Module 14100 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14101, dependencyMap.paths), c3, arg0);
}
