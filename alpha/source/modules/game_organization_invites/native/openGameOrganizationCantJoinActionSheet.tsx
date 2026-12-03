// Module ID: 12077
// Function ID: 12078
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11333, 5581, 12078, 2123, 2]
// Exports: default

// Module 12077 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11333 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12078, dependencyMap.paths), closure_3, obj2);
};
