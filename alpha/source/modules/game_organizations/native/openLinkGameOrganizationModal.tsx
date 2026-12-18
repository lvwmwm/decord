// Module ID: 21025
// Function ID: 21026
// Name: openLinkGameOrganizationModal
// Dependencies: [21024, 5903, 21026, 2127, 2]
// Exports: default

// Module 21025 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21024 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let game;
  let gameOrganizations;
  let guildId;
  ({ game, guildId, gameOrganizations } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21026, dependencyMap.paths), { game, guildId, gameOrganizations }, closure_3);
};
