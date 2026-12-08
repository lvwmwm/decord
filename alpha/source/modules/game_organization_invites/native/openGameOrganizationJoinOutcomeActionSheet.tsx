// Module ID: 12263
// Function ID: 12264
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11498, 5620, 12264, 2124, 2]
// Exports: default

// Module 12263 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11498 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12264, dependencyMap.paths), closure_3, obj2);
};
