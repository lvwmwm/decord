// Module ID: 17685
// Function ID: 17686
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [9614, 12030, 1112, 3067, 4926, 17206, 2]

// Module 17685 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1112 */;
import _modDef3067 from "module_3067" /* 3067 */;
import UserSettings from "UserSettings" /* 4926 */;
import SettingsConstants from "SettingsConstants" /* 9614 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17206 */;
import SettingBuilders from "SettingBuilders" /* 12030 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3067.A0FVCV);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3067.vHX6RG);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;
