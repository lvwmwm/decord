// Module ID: 21161
// Function ID: 21162
// Name: openGameOrganizationGenericErrorActionSheet
// Dependencies: [21137, 5834, 21162, 2128, 2]
// Exports: default

// Module 21161 (openGameOrganizationGenericErrorActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21137 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationGenericErrorActionSheet.tsx");

export default function openGameOrganizationGenericErrorActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21162, dependencyMap.paths), closure_3, arg0);
};
