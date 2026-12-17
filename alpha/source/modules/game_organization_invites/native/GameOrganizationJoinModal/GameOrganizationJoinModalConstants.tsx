// Module ID: 12503
// Function ID: 12504
// Name: GameOrganizationJoinModalConstants
// Dependencies: [11677, 5894, 2]
// Exports: closeGameOrganizationJoinModal

// Module 12503 (GameOrganizationJoinModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11677 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationJoinModalConstants.tsx");

export const GameOrganizationJoinScenes = { VIEW: "VIEW", ACCEPT: "ACCEPT" };
export function closeGameOrganizationJoinModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_2);
}
