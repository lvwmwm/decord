// Module ID: 21015
// Function ID: 21016
// Name: openGameOrganizationGenericErrorActionSheet
// Dependencies: [20991, 5736, 21016, 2127, 2]
// Exports: default

// Module 21015 (openGameOrganizationGenericErrorActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20991 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationGenericErrorActionSheet.tsx");

export default function openGameOrganizationGenericErrorActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21016, dependencyMap.paths), closure_3, arg0);
};
