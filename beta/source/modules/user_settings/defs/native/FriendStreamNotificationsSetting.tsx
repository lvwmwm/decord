// Module ID: 17202
// Function ID: 17203
// Name: FriendStreamNotificationsSetting
// Dependencies: [9613, 12029, 1112, 4926, 17203, 2]

// Module 17202 (FriendStreamNotificationsSetting)
import intl2 from "intl" /* 1112 */;
import UserSettings from "UserSettings" /* 4926 */;
import SettingsConstants from "SettingsConstants" /* 9613 */;
import GoLiveNotificationUtils from "GoLiveNotificationUtils" /* 17203 */;
import SettingBuilders from "SettingBuilders" /* 12029 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.FEFn90);
  },
  parent: MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.StreamNotificationsEnabled.useSetting,
  onValueChange: GoLiveNotificationUtils.onGoLiveNotificationSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendStreamNotificationsSetting.tsx");

export default toggle;
