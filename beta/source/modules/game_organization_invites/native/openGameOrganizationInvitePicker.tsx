// Module ID: 12190
// Function ID: 12191
// Name: openGameOrganizationInvitePicker
// Dependencies: [11985, 5315, 12191, 2121, 2]
// Exports: default

// Module 12190 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId };
  obj.openLazy(asyncRequire(12191, dependencyMap.paths), closure_3, obj2);
};
