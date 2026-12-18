// Module ID: 12378
// Function ID: 12379
// Name: openGameOrganizationInvitePicker
// Dependencies: [11698, 5764, 12379, 2127, 2]
// Exports: default

// Module 12378 (openGameOrganizationInvitePicker)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11698 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { userId, source };
  obj.openLazy(asyncRequire(12379, dependencyMap.paths), closure_3, obj2);
};
