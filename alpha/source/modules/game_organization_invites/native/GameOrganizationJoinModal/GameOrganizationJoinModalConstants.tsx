// Module ID: 12492
// Function ID: 12493
// Name: GameOrganizationJoinModalConstants
// Dependencies: [11667, 5878, 2]
// Exports: closeGameOrganizationJoinModal

// Module 12492 (GameOrganizationJoinModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11667 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationJoinModalConstants.tsx");

export const GameOrganizationJoinScenes = { VIEW: "VIEW", ACCEPT: "ACCEPT" };
export function closeGameOrganizationJoinModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_2);
}
