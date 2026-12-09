// Module ID: 12414
// Function ID: 12415
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11985, 5315, 12415, 2121, 2]
// Exports: default

// Module 12414 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12415, dependencyMap.paths), closure_3, obj2);
};
