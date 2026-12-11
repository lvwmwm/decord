// Module ID: 12188
// Function ID: 12189
// Name: openGameOrganizationInvitePicker
// Dependencies: [11567, 5671, 12189, 2125, 2]
// Exports: default

// Module 12188 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(12189, dependencyMap.paths), closure_3, obj2);
};
