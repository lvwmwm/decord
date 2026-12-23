// Module ID: 12785
// Function ID: 12786
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [12009, 5971, 12786, 2128, 2]
// Exports: default

// Module 12785 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12009 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12786, dependencyMap.paths), obj2, closure_3);
};
