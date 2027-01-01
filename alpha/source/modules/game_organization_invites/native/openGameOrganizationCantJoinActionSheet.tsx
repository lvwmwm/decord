// Module ID: 12999
// Function ID: 13000
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [12160, 5835, 13000, 2128, 2]
// Exports: default

// Module 12999 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12160 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(13000, dependencyMap.paths), closure_3, obj2);
};
