// Module ID: 12497
// Function ID: 12498
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11665, 5878, 12498, 2126, 2]
// Exports: default

// Module 12497 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11665 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12498, dependencyMap.paths), obj2, closure_3);
};
