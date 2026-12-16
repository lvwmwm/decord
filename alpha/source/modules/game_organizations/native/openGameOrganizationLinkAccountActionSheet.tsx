// Module ID: 20961
// Function ID: 20962
// Name: openGameOrganizationLinkAccountActionSheet
// Dependencies: [20949, 5740, 12530, 2126, 2]
// Exports: default

// Module 20961 (openGameOrganizationLinkAccountActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20949 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx");

export default function openGameOrganizationLinkAccountActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12530, dependencyMap.paths), closure_3, arg0);
};
