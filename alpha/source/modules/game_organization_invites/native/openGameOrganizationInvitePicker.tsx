// Module ID: 12666
// Function ID: 12667
// Name: openGameOrganizationInvitePicker
// Dependencies: [12011, 5834, 12667, 2128, 2]
// Exports: default

// Module 12666 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12011 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(12667, dependencyMap.paths), closure_3, obj2);
};
