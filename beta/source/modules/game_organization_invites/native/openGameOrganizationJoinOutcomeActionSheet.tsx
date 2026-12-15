// Module ID: 12376
// Function ID: 12377
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11589, 5671, 12377, 2125, 2]
// Exports: default

// Module 12376 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11589 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12377, dependencyMap.paths), closure_3, obj2);
};
