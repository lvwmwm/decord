// Module ID: 21015
// Function ID: 21016
// Name: openGameOrganizationLinkUnavailableActionSheet
// Dependencies: [20983, 5736, 12655, 2127, 2]
// Exports: default

// Module 21015 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { gameName, status };
  obj.openLazy(asyncRequire(12655, dependencyMap.paths), closure_3, obj2);
};
