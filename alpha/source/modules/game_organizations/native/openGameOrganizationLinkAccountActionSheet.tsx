// Module ID: 21168
// Function ID: 21169
// Name: openGameOrganizationLinkAccountActionSheet
// Dependencies: [21137, 5834, 12828, 2128, 2]
// Exports: default

// Module 21168 (openGameOrganizationLinkAccountActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21137 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx");

export default function openGameOrganizationLinkAccountActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12828, dependencyMap.paths), closure_3, arg0);
};
