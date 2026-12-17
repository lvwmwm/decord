// Module ID: 12518
// Function ID: 12519
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11677, 5755, 12519, 2127, 2]
// Exports: default

// Module 12518 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11677 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12519, dependencyMap.paths), closure_3, obj2);
};
