// Module ID: 12355
// Function ID: 12356
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11589, 5671, 12356, 2125, 2]
// Exports: default

// Module 12355 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11589 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12356, dependencyMap.paths), closure_3, obj2);
};
