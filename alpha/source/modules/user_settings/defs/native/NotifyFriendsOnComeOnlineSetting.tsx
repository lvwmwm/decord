// Module ID: 18183
// Function ID: 18184
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [8485, 11882, 1113, 3119, 5068, 17705, 2]

// Module 18183 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3119 from "module_3119" /* 3119 */;
import UserSettings from "UserSettings" /* 5068 */;
import SettingsConstants from "SettingsConstants" /* 8485 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17705 */;
import SettingBuilders from "SettingBuilders" /* 11882 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3119.A0FVCV);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3119.vHX6RG);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;
