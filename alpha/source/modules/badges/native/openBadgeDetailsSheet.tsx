// Module ID: 13825
// Function ID: 13826
// Name: openBadgeDetailsSheet
// Dependencies: [5645, 13826, 2124, 2]
// Exports: openBadgeDetailsSheet

// Module 13825 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13826, dependencyMap.paths), c3, arg0);
}
