// Module ID: 12366
// Function ID: 12367
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11582, 5809, 12367, 2125, 2]
// Exports: default

// Module 12366 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11582 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12367, dependencyMap.paths), obj2, closure_3);
};
