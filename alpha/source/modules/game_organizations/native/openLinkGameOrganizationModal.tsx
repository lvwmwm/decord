// Module ID: 20979
// Function ID: 20980
// Name: openLinkGameOrganizationModal
// Dependencies: [20978, 5894, 20980, 2127, 2]
// Exports: default

// Module 20979 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let error;
  let game;
  let gameOrganizations;
  let guildId;
  ({ game, guildId, gameOrganizations, error } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(20980, dependencyMap.paths), { game, guildId, gameOrganizations, error }, closure_3);
};
