// Module ID: 10645
// Function ID: 10646
// Name: openProfileSettings
// Dependencies: [1392, 10646, 1071, 1081, 8900, 10647, 8442, 2]
// Exports: openProfileSettings

// Module 10645 (openProfileSettings)
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import openUserSettings from "openUserSettings" /* 8442 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10647 */;
import UserStore from "UserStore" /* 1392 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10646 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8900 */;
import size from "module_2" /* 2 */;

const UserSettingsSections = Constants.UserSettingsSections;
const constants = UserSettingsConstants.ProfileCustomizationSubsection;
const result = size.fileFinishedImporting("modules/profile_customization/openProfileSettings.tsx");

export function openProfileSettings(arg0) {
  let USER_PROFILE;
  let analyticsLocations;
  let guild;
  let initialTab;
  let isWYSIWYGEnabled;
  let scrollPosition;
  ({ guild, analyticsLocations, isWYSIWYGEnabled } = arg0);
  ({ scrollPosition, initialTab } = arg0);
  if (null != guild) {
    const obj = GuildIdentityActionCreators;
    const guildIdentitySettings = obj.initGuildIdentitySettings(guild.id);
  }
  const setState = ProfileCustomizationNavigationStore.setState;
  if (null != guild) {
    USER_PROFILE = constants.GUILD;
  } else {
    USER_PROFILE = constants.USER_PROFILE;
  }
  setState({ subsection: USER_PROFILE, scrollPosition });
  const obj2 = { screen: UserSettingsSections.PROFILE_CUSTOMIZATION, params: { initialTab } };
  openUserSettings.openUserSettings(obj2);
}
