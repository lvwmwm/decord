// Module ID: 13745
// Function ID: 13746
// Name: CreateGameInvitePostModalActionCreators
// Dependencies: [5757, 13746, 2124, 2]
// Exports: closeCreateGameInvitePostModal, openCreateGameInvitePostModal

// Module 13745 (CreateGameInvitePostModalActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

let c3 = "create-game-invite-post";
const result = size.fileFinishedImporting("modules/game_invite_channels/native/CreateGameInvitePostModalActionCreators.tsx");

export function openCreateGameInvitePostModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(13746, dependencyMap.paths), merged, c3);
}
export function closeCreateGameInvitePostModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
