// Module ID: 12787
// Function ID: 12788
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [12011, 5973, 12788, 2128, 2]
// Exports: default

// Module 12787 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12011 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12788, dependencyMap.paths), obj2, closure_3);
};
