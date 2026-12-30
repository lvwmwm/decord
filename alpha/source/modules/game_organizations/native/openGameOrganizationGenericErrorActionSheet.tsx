// Module ID: 21209
// Function ID: 21210
// Name: openGameOrganizationGenericErrorActionSheet
// Dependencies: [21185, 5835, 21210, 2128, 2]
// Exports: default

// Module 21209 (openGameOrganizationGenericErrorActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21185 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationGenericErrorActionSheet.tsx");

export default function openGameOrganizationGenericErrorActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21210, dependencyMap.paths), closure_3, arg0);
};
