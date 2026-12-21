// Module ID: 21013
// Function ID: 21014
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [20991, 5875, 21014, 2127, 2]
// Exports: default

// Module 21013 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20991 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21014, dependencyMap.paths), merged, closure_3);
};
