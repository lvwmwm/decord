// Module ID: 21010
// Function ID: 21011
// Name: openGameOrganizationLinkUnavailableActionSheet
// Dependencies: [20978, 5755, 12540, 2127, 2]
// Exports: default

// Module 21010 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { gameName, status };
  obj.openLazy(asyncRequire(12540, dependencyMap.paths), closure_3, obj2);
};
