// Module ID: 21155
// Function ID: 21156
// Name: openGameOrganizationGenericErrorActionSheet
// Dependencies: [21131, 5834, 21156, 2128, 2]
// Exports: default

// Module 21155 (openGameOrganizationGenericErrorActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21131 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationGenericErrorActionSheet.tsx");

export default function openGameOrganizationGenericErrorActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21156, dependencyMap.paths), closure_3, arg0);
};
