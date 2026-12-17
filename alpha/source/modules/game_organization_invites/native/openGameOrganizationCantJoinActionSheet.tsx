// Module ID: 12497
// Function ID: 12498
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11677, 5755, 12498, 2127, 2]
// Exports: default

// Module 12497 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11677 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12498, dependencyMap.paths), closure_3, obj2);
};
