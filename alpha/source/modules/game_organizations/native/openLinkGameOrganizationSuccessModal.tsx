// Module ID: 21046
// Function ID: 21047
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [21024, 5903, 21047, 2127, 2]
// Exports: default

// Module 21046 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21024 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21047, dependencyMap.paths), merged, closure_3);
};
