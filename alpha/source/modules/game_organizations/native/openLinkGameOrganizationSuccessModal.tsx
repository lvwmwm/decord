// Module ID: 21220
// Function ID: 21221
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [21198, 5974, 21221, 2128, 2]
// Exports: default

// Module 21220 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21198 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21221, dependencyMap.paths), merged, closure_3);
};
