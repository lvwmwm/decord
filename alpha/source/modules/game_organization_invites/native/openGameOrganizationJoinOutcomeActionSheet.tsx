// Module ID: 12253
// Function ID: 12254
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11488, 5617, 12254, 2124, 2]
// Exports: default

// Module 12253 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11488 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12254, dependencyMap.paths), closure_3, obj2);
};
