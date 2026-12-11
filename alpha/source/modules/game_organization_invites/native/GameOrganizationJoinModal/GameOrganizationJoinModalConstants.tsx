// Module ID: 12327
// Function ID: 12328
// Name: GameOrganizationJoinModalConstants
// Dependencies: [11555, 5806, 2]
// Exports: closeGameOrganizationJoinModal

// Module 12327 (GameOrganizationJoinModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11555 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationJoinModalConstants.tsx");

export const GameOrganizationJoinScenes = { VIEW: "VIEW", ACCEPT: "ACCEPT" };
export function closeGameOrganizationJoinModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_2);
}
