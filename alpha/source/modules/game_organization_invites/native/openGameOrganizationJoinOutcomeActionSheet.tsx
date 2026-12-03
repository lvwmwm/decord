// Module ID: 12097
// Function ID: 12098
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11333, 5581, 12098, 2123, 2]
// Exports: default

// Module 12097 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11333 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12098, dependencyMap.paths), closure_3, obj2);
};
