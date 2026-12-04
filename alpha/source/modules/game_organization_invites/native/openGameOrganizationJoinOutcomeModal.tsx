// Module ID: 12156
// Function ID: 12157
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11400, 5783, 12157, 2124, 2]
// Exports: default

// Module 12156 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11400 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12157, dependencyMap.paths), obj2, closure_3);
};
