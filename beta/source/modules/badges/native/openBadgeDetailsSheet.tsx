// Module ID: 14393
// Function ID: 14394
// Name: openBadgeDetailsSheet
// Dependencies: [5832, 14394, 2128, 2]
// Exports: openBadgeDetailsSheet

// Module 14393 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14394, dependencyMap.paths), c3, arg0);
}
