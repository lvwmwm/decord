// Module ID: 21195
// Function ID: 21196
// Name: LinkGameOrganizationModalConstants
// Dependencies: [21192, 5974, 2]
// Exports: closeLinkGameOrganizationModal

// Module 21195 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21192 */;
import size from "module_2" /* 2 */;

let LinkGameOrganizationStep;
let c2;
({ LINK_GAME_ORGANIZATION_MODAL_KEY: c2, LinkGameOrganizationStep } = GameOrganizationsConstants);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx");

export const LinkGameOrganizationScenes = { NO_ORGANIZATIONS: "NO_ORGANIZATIONS" };
export function closeLinkGameOrganizationModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(React2);
}
