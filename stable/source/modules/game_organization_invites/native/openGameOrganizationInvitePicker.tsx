// Module ID: 12087
// Function ID: 12088
// Name: openGameOrganizationInvitePicker
// Dependencies: [11490, 5619, 12088, 2124, 2]
// Exports: default

// Module 12087 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11490 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(12088, dependencyMap.paths), closure_3, obj2);
};
