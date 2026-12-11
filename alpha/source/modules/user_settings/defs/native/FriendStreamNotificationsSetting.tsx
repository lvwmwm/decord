// Module ID: 17663
// Function ID: 17664
// Name: FriendStreamNotificationsSetting
// Dependencies: [8480, 11869, 1113, 5066, 17664, 2]

// Module 17663 (FriendStreamNotificationsSetting)
import intl2 from "intl" /* 1113 */;
import UserSettings from "UserSettings" /* 5066 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import GoLiveNotificationUtils from "GoLiveNotificationUtils" /* 17664 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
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
