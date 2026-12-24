// Module ID: 12773
// Function ID: 12774
// Name: trackGameOrganizationInviteJoinClicked
// Dependencies: [502, 1071, 5785, 12774, 12023, 2]
// Exports: default

// Module 12773 (trackGameOrganizationInviteJoinClicked)
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5785 */;
import getGameOrganizationCharacterModeNameDefault from "getGameOrganizationCharacterModeName" /* 12023 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 12774 */;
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
