// Module ID: 12331
// Function ID: 12332
// Name: trackGameOrganizationInviteJoinClicked
// Dependencies: [502, 1071, 5621, 12332, 2]
// Exports: default

// Module 12331 (trackGameOrganizationInviteJoinClicked)
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 12332 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx");

export default function trackGameOrganizationInviteJoinClicked(inviterId, location_stack) {
  const obj = { is_inviter: inviterId.inviterId === AuthenticationStore.getId(), location_stack };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const GAME_ORGANIZATION_INVITE_JOIN_CLICKED = AnalyticEvents.GAME_ORGANIZATION_INVITE_JOIN_CLICKED;
  AppAnalyticsUtilsDefault;
  const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(inviterId));
  trackWithMetadata(GAME_ORGANIZATION_INVITE_JOIN_CLICKED, obj);
};
