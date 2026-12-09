// Module ID: 12406
// Function ID: 12407
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11985, 6188, 12407, 2121, 2]
// Exports: default

// Module 12406 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12407, dependencyMap.paths), obj2, closure_3);
};
