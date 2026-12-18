// Module ID: 12540
// Function ID: 12541
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11698, 5903, 12541, 2127, 2]
// Exports: default

// Module 12540 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11698 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12541, dependencyMap.paths), obj2, closure_3);
};
