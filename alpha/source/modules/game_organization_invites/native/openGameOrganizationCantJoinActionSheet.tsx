// Module ID: 12145
// Function ID: 12146
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11401, 5645, 12146, 2124, 2]
// Exports: default

// Module 12145 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11401 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12146, dependencyMap.paths), closure_3, obj2);
};
