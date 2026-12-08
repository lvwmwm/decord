// Module ID: 12255
// Function ID: 12256
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11498, 5758, 12256, 2124, 2]
// Exports: default

// Module 12255 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11498 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12256, dependencyMap.paths), obj2, closure_3);
};
