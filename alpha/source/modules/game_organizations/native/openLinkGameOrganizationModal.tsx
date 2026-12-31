// Module ID: 21193
// Function ID: 21194
// Name: openLinkGameOrganizationModal
// Dependencies: [21192, 5974, 21194, 2128, 2]
// Exports: default

// Module 21193 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21192 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let game;
  let gameOrganizations;
  let guildId;
  ({ game, guildId, gameOrganizations } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21194, dependencyMap.paths), { game, guildId, gameOrganizations }, closure_3);
};
