// Module ID: 20992
// Function ID: 20993
// Name: openLinkGameOrganizationModal
// Dependencies: [20991, 5875, 20993, 2127, 2]
// Exports: default

// Module 20992 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20991 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let game;
  let gameOrganizations;
  let guildId;
  ({ game, guildId, gameOrganizations } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(20993, dependencyMap.paths), { game, guildId, gameOrganizations }, closure_3);
};
