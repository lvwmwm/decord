// Module ID: 21222
// Function ID: 21223
// Name: openGameOrganizationGenericErrorActionSheet
// Dependencies: [21198, 5835, 21223, 2128, 2]
// Exports: default

// Module 21222 (openGameOrganizationGenericErrorActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21198 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationGenericErrorActionSheet.tsx");

export default function openGameOrganizationGenericErrorActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21223, dependencyMap.paths), closure_3, arg0);
};
