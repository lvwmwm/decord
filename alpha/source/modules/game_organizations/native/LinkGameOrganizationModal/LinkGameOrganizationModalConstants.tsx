// Module ID: 20988
// Function ID: 20989
// Name: LinkGameOrganizationModalConstants
// Dependencies: [20985, 5875, 2]
// Exports: closeLinkGameOrganizationModal

// Module 20988 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20985 */;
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
