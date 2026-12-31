// Module ID: 21214
// Function ID: 21215
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [21192, 5974, 21215, 2128, 2]
// Exports: default

// Module 21214 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21192 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21215, dependencyMap.paths), merged, closure_3);
};
