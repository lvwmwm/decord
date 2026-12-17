// Module ID: 12510
// Function ID: 12511
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11677, 5894, 12511, 2127, 2]
// Exports: default

// Module 12510 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11677 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12511, dependencyMap.paths), obj2, closure_3);
};
