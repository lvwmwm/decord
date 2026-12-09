// Module ID: 12255
// Function ID: 12256
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11490, 5619, 12256, 2124, 2]
// Exports: default

// Module 12255 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11490 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12256, dependencyMap.paths), closure_3, obj2);
};
