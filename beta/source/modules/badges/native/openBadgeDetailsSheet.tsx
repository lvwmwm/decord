// Module ID: 13932
// Function ID: 13933
// Name: openBadgeDetailsSheet
// Dependencies: [5617, 13933, 2124, 2]
// Exports: openBadgeDetailsSheet

// Module 13932 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13933, dependencyMap.paths), c3, arg0);
}
