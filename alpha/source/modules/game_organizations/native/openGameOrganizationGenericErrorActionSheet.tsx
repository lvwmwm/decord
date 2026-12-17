// Module ID: 21002
// Function ID: 21003
// Name: openGameOrganizationGenericErrorActionSheet
// Dependencies: [20978, 5755, 21003, 2127, 2]
// Exports: default

// Module 21002 (openGameOrganizationGenericErrorActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationGenericErrorActionSheet.tsx");

export default function openGameOrganizationGenericErrorActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21003, dependencyMap.paths), closure_3, arg0);
};
