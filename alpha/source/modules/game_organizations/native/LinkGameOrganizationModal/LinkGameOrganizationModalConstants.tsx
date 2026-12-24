// Module ID: 21132
// Function ID: 21133
// Name: LinkGameOrganizationModalConstants
// Dependencies: [21129, 5973, 2]
// Exports: closeLinkGameOrganizationModal

// Module 21132 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21129 */;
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
