// Module ID: 12486
// Function ID: 12487
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11667, 5740, 12487, 2126, 2]
// Exports: default

// Module 12486 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11667 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12487, dependencyMap.paths), closure_3, obj2);
};
