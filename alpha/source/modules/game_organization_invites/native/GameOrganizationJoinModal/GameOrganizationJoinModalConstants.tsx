// Module ID: 12995
// Function ID: 12996
// Name: GameOrganizationJoinModalConstants
// Dependencies: [12149, 5974, 2]
// Exports: closeGameOrganizationJoinModal

// Module 12995 (GameOrganizationJoinModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12149 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationJoinModalConstants.tsx");

export const GameOrganizationJoinScenes = { VIEW: "VIEW", ACCEPT: "ACCEPT" };
export function closeGameOrganizationJoinModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_2);
}
