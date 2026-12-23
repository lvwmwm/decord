// Module ID: 21147
// Function ID: 21148
// Name: openGameOrganizationLinkUnavailableActionSheet
// Dependencies: [21115, 5834, 12817, 2128, 2]
// Exports: default

// Module 21147 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21115 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { gameName, status };
  obj.openLazy(asyncRequire(12817, dependencyMap.paths), closure_3, obj2);
};
