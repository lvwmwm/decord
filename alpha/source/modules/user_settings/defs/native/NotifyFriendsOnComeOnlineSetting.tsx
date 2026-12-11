// Module ID: 18124
// Function ID: 18125
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [8475, 11856, 1113, 3117, 5062, 17646, 2]

// Module 18124 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3117 from "module_3117" /* 3117 */;
import UserSettings from "UserSettings" /* 5062 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17646 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3117.A0FVCV);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3117.vHX6RG);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;
