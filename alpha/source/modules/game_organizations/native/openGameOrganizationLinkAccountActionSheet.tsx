// Module ID: 21016
// Function ID: 21017
// Name: openGameOrganizationLinkAccountActionSheet
// Dependencies: [20985, 5736, 12658, 2127, 2]
// Exports: default

// Module 21016 (openGameOrganizationLinkAccountActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx");

export default function openGameOrganizationLinkAccountActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12658, dependencyMap.paths), closure_3, arg0);
};
