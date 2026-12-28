// Module ID: 21169
// Function ID: 21170
// Name: openGameOrganizationLinkUnavailableActionSheet
// Dependencies: [21137, 5834, 12827, 2128, 2]
// Exports: default

// Module 21169 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21137 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { gameName, status };
  obj.openLazy(asyncRequire(12827, dependencyMap.paths), closure_3, obj2);
};
