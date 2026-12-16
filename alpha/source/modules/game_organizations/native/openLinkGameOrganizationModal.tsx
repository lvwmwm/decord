// Module ID: 20950
// Function ID: 20951
// Name: openLinkGameOrganizationModal
// Dependencies: [20949, 5878, 20951, 2126, 2]
// Exports: default

// Module 20950 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20949 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let error;
  let game;
  let gameOrganizations;
  ({ game, gameOrganizations, error } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(20951, dependencyMap.paths), { game, gameOrganizations, error }, closure_3);
};
