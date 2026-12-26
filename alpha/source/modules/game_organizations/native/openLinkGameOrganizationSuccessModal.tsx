// Module ID: 21153
// Function ID: 21154
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [21131, 5973, 21154, 2128, 2]
// Exports: default

// Module 21153 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21131 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21154, dependencyMap.paths), merged, closure_3);
};
