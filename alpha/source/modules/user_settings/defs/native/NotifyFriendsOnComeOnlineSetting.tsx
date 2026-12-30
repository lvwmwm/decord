// Module ID: 18720
// Function ID: 18721
// Name: NotifyFriendsOnComeOnlineSetting
// Dependencies: [8658, 12411, 1114, 3235, 5226, 18234, 2]

// Module 18720 (NotifyFriendsOnComeOnlineSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3235 from "module_3235" /* 3235 */;
import UserSettings from "UserSettings" /* 5226 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 18234 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3235.A0FVCV);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3235.vHX6RG);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;
