// Module ID: 11996
// Function ID: 11997
// Name: openGameOrganizationInvitePicker
// Dependencies: [11401, 5645, 11997, 2124, 2]
// Exports: default

// Module 11996 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11401 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(11997, dependencyMap.paths), closure_3, obj2);
};
