// Module ID: 21181
// Function ID: 21182
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [21159, 5974, 21182, 2128, 2]
// Exports: default

// Module 21181 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21159 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21182, dependencyMap.paths), merged, closure_3);
};
