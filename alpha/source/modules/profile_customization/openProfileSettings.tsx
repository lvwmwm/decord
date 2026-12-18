// Module ID: 10553
// Function ID: 10554
// Name: openProfileSettings
// Dependencies: [1391, 10554, 1071, 1081, 8817, 10555, 8369, 2]
// Exports: openProfileSettings

// Module 10553 (openProfileSettings)
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import openUserSettings from "openUserSettings" /* 8369 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10555 */;
import UserStore from "UserStore" /* 1391 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10554 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8817 */;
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
