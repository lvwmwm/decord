// Module ID: 20945
// Function ID: 20946
// Name: openLinkGameOrganizationModal
// Dependencies: [20944, 5878, 20946, 2126, 2]
// Exports: default

// Module 20945 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20944 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let error;
  let game;
  let gameOrganizations;
  ({ game, gameOrganizations, error } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(20946, dependencyMap.paths), { game, gameOrganizations, error }, closure_3);
};
