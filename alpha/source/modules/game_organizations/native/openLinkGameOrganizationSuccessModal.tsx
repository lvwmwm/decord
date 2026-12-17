// Module ID: 21000
// Function ID: 21001
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [20978, 5894, 21001, 2127, 2]
// Exports: default

// Module 21000 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21001, dependencyMap.paths), merged, closure_3);
};
