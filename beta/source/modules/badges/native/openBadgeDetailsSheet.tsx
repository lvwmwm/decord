// Module ID: 13934
// Function ID: 13935
// Name: openBadgeDetailsSheet
// Dependencies: [5619, 13935, 2124, 2]
// Exports: openBadgeDetailsSheet

// Module 13934 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13935, dependencyMap.paths), c3, arg0);
}
