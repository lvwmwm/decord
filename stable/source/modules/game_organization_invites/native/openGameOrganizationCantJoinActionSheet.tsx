// Module ID: 12235
// Function ID: 12236
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11490, 5619, 12236, 2124, 2]
// Exports: default

// Module 12235 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11490 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12236, dependencyMap.paths), closure_3, obj2);
};
