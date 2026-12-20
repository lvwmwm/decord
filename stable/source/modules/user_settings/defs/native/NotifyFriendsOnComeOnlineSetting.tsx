// Module ID: 18191
// Function ID: 18192
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [8486, 11884, 1113, 3119, 5068, 17712, 2]

// Module 18191 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3119 from "module_3119" /* 3119 */;
import UserSettings from "UserSettings" /* 5068 */;
import SettingsConstants from "SettingsConstants" /* 8486 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17712 */;
import SettingBuilders from "SettingBuilders" /* 11884 */;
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
