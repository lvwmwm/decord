// Module ID: 12527
// Function ID: 12528
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11698, 5764, 12528, 2127, 2]
// Exports: default

// Module 12527 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11698 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12528, dependencyMap.paths), closure_3, obj2);
};
