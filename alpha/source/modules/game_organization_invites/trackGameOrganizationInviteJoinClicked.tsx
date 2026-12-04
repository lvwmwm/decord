// Module ID: 12137
// Function ID: 12138
// Name: trackGameOrganizationInviteJoinClicked
// Dependencies: [502, 1071, 5599, 12138, 2]
// Exports: default

// Module 12137 (trackGameOrganizationInviteJoinClicked)
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5599 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 12138 */;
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
