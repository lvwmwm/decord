// Module ID: 18334
// Function ID: 18335
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [8571, 11972, 1114, 3192, 5143, 17840, 2]

// Module 18334 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3192 from "module_3192" /* 3192 */;
import UserSettings from "UserSettings" /* 5143 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17840 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3192.A0FVCV);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3192.vHX6RG);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;
