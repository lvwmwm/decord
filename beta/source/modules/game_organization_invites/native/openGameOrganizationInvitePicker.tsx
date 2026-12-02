// Module ID: 12189
// Function ID: 12190
// Name: openGameOrganizationInvitePicker
// Dependencies: [11984, 5315, 12190, 2121, 2]
// Exports: default

// Module 12189 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11984 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId };
  obj.openLazy(asyncRequire(12190, dependencyMap.paths), closure_3, obj2);
};
