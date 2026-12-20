// Module ID: 12635
// Function ID: 12636
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11852, 5736, 12636, 2127, 2]
// Exports: default

// Module 12635 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11852 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12636, dependencyMap.paths), closure_3, obj2);
};
