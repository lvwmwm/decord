// Module ID: 12670
// Function ID: 12671
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11895, 5875, 12671, 2127, 2]
// Exports: default

// Module 12670 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11895 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12671, dependencyMap.paths), obj2, closure_3);
};
