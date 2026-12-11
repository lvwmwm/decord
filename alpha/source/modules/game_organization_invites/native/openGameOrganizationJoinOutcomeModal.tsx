// Module ID: 12334
// Function ID: 12335
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11555, 5806, 12335, 2125, 2]
// Exports: default

// Module 12334 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11555 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12335, dependencyMap.paths), obj2, closure_3);
};
