// Module ID: 21007
// Function ID: 21008
// Name: openLinkGameOrganizationSuccessModal
// Dependencies: [20985, 5875, 21008, 2127, 2]
// Exports: default

// Module 21007 (openLinkGameOrganizationSuccessModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21008, dependencyMap.paths), merged, closure_3);
};
