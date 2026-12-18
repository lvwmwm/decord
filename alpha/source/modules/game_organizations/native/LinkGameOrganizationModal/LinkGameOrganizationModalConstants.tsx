// Module ID: 21027
// Function ID: 21028
// Name: LinkGameOrganizationModalConstants
// Dependencies: [21024, 5903, 2]
// Exports: closeLinkGameOrganizationModal

// Module 21027 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21024 */;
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
