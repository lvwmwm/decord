// Module ID: 13940
// Function ID: 13941
// Name: openBadgeDetailsSheet
// Dependencies: [5620, 13941, 2124, 2]
// Exports: openBadgeDetailsSheet

// Module 13940 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13941, dependencyMap.paths), c3, arg0);
}
