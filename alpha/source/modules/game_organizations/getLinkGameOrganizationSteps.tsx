// Module ID: 20995
// Function ID: 20996
// Name: getLinkGameOrganizationSteps
// Dependencies: [20983, 2]
// Exports: default, hasSelectChannelsStep

// Module 20995 (getLinkGameOrganizationSteps)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import size from "module_2" /* 2 */;

const LinkGameOrganizationStep = GameOrganizationsConstants.LinkGameOrganizationStep;
const items = [, , ];
({ SELECT_ORGANIZATION: arr[0], SELECT_CHANNELS: arr[1], REVIEW: arr[2] } = LinkGameOrganizationStep);
let closure_2 = items.filter((item) => item !== LinkGameOrganizationStep.SELECT_CHANNELS);
const result = size.fileFinishedImporting("modules/game_organizations/getLinkGameOrganizationSteps.tsx");

export default function getLinkGameOrganizationSteps(channels) {
  return null == channels || channels.channels.length > 0 ? items : closure_2;
};
export function hasSelectChannelsStep(channels) {
  return null == channels || channels.channels.length > 0;
}
