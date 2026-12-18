// Module ID: 18448
// Function ID: 18449
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [8586, 11993, 1114, 3200, 5155, 17958, 2]

// Module 18448 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3200 from "module_3200" /* 3200 */;
import UserSettings from "UserSettings" /* 5155 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17958 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3200.A0FVCV);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3200.vHX6RG);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;
