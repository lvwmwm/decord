// Module ID: 11928
// Function ID: 11929
// Name: openGameOrganizationInvitePicker
// Dependencies: [11333, 5581, 11929, 2123, 2]
// Exports: default

// Module 11928 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11333 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(11929, dependencyMap.paths), closure_3, obj2);
};
