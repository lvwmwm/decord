// Module ID: 13759
// Function ID: 13760
// Name: openBadgeDetailsSheet
// Dependencies: [5581, 13760, 2123, 2]
// Exports: openBadgeDetailsSheet

// Module 13759 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13760, dependencyMap.paths), c3, arg0);
}
