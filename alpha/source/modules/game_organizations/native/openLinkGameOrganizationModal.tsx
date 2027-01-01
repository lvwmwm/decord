// Module ID: 21199
// Function ID: 21200
// Name: openLinkGameOrganizationModal
// Dependencies: [21198, 5974, 21200, 2128, 2]
// Exports: default

// Module 21199 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21198 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let game;
  let gameOrganizations;
  let guildId;
  ({ game, guildId, gameOrganizations } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(21200, dependencyMap.paths), { game, guildId, gameOrganizations }, closure_3);
};
