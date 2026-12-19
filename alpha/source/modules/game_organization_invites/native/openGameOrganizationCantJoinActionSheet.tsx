// Module ID: 12612
// Function ID: 12613
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11852, 5736, 12613, 2127, 2]
// Exports: default

// Module 12612 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11852 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12613, dependencyMap.paths), closure_3, obj2);
};
