// Module ID: 12130
// Function ID: 12131
// Name: openGameOrganizationInvitePicker
// Dependencies: [11517, 5634, 12131, 2125, 2]
// Exports: default

// Module 12130 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11517 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(12131, dependencyMap.paths), closure_3, obj2);
};
