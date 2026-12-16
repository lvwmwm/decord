// Module ID: 12507
// Function ID: 12508
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11667, 5740, 12508, 2126, 2]
// Exports: default

// Module 12507 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11667 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12508, dependencyMap.paths), closure_3, obj2);
};
