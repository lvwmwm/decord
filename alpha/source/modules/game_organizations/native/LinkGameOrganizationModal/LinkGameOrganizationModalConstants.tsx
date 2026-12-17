// Module ID: 20981
// Function ID: 20982
// Name: LinkGameOrganizationModalConstants
// Dependencies: [20978, 5894, 2]
// Exports: closeLinkGameOrganizationModal

// Module 20981 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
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
