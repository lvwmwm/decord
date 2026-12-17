// Module ID: 10535
// Function ID: 10536
// Name: openProfileSettings
// Dependencies: [1391, 10536, 1071, 1081, 8802, 10537, 8354, 2]
// Exports: openProfileSettings

// Module 10535 (openProfileSettings)
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import openUserSettings from "openUserSettings" /* 8354 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10537 */;
import UserStore from "UserStore" /* 1391 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10536 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8802 */;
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
