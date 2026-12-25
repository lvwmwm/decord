// Module ID: 21142
// Function ID: 21143
// Name: getLinkGameOrganizationSteps
// Dependencies: [21130, 2]
// Exports: default, hasSelectChannelsStep

// Module 21142 (getLinkGameOrganizationSteps)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21130 */;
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
