// Module ID: 12885
// Function ID: 12886
// Name: getGameOrganizationJoinViewImpressionStep
// Dependencies: [12032, 2]
// Exports: default

// Module 12885 (getGameOrganizationJoinViewImpressionStep)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12032 */;
import size from "module_2" /* 2 */;

const constants = GameOrganizationInviteConstants.GameOrganizationInviteJoinImpressionSteps;
const result = size.fileFinishedImporting("modules/game_organization_invites/getGameOrganizationJoinViewImpressionStep.tsx");

export default function getGameOrganizationJoinViewImpressionStep(arr) {
  if (null != arr) {
    let VIEW;
    if (!arr.some((eligible) => eligible.eligible)) {
      VIEW = constants.NO_ELIGIBLE_CHARACTERS;
    }
    return VIEW;
  }
  VIEW = constants.VIEW;
};
