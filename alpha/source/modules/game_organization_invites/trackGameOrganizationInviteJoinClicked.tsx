// Module ID: 12992
// Function ID: 12993
// Name: trackGameOrganizationInviteJoinClicked
// Dependencies: [502, 1071, 5786, 12993, 12169, 2]
// Exports: default

// Module 12992 (trackGameOrganizationInviteJoinClicked)
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5786 */;
import getGameOrganizationCharacterModeNameDefault from "getGameOrganizationCharacterModeName" /* 12169 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 12993 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx");

export default function trackGameOrganizationInviteJoinClicked(application, location_stack) {
  const obj = { is_inviter: application.inviterId === AuthenticationStore.getId(), location_stack };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const GAME_ORGANIZATION_INVITE_JOIN_CLICKED = AnalyticEvents.GAME_ORGANIZATION_INVITE_JOIN_CLICKED;
  AppAnalyticsUtilsDefault;
  const tmp2 = getGameOrganizationInviteAnalyticsPropertiesDefault;
  const merged = Object.assign(tmp2(application, getGameOrganizationCharacterModeNameDefault(application.application.id)));
  trackWithMetadata(GAME_ORGANIZATION_INVITE_JOIN_CLICKED, obj);
};
