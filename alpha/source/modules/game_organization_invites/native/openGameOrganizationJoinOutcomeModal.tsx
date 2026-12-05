// Module ID: 12209
// Function ID: 12210
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11451, 5754, 12210, 2124, 2]
// Exports: default

// Module 12209 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11451 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12210, dependencyMap.paths), obj2, closure_3);
};
