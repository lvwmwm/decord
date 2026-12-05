// Module ID: 12197
// Function ID: 12198
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11451, 5616, 12198, 2124, 2]
// Exports: default

// Module 12197 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11451 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12198, dependencyMap.paths), closure_3, obj2);
};
