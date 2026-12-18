// Module ID: 12548
// Function ID: 12549
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11698, 5764, 12549, 2127, 2]
// Exports: default

// Module 12548 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11698 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12549, dependencyMap.paths), closure_3, obj2);
};
