// Module ID: 21056
// Function ID: 21057
// Name: openGameOrganizationLinkUnavailableActionSheet
// Dependencies: [21024, 5764, 12570, 2127, 2]
// Exports: default

// Module 21056 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21024 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { gameName, status };
  obj.openLazy(asyncRequire(12570, dependencyMap.paths), closure_3, obj2);
};
