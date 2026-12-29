// Module ID: 18166
// Function ID: 18167
// Name: FriendAnniversaryNotificationSetting
// Dependencies: [8661, 12393, 1114, 5226, 18167, 3395, 18144, 2]

// Module 18166 (FriendAnniversaryNotificationSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3395 from "module_3395" /* 3395 */;
import UserSettings from "UserSettings" /* 5226 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import MobileNotifSettings from "MobileNotifSettings" /* 18144 */;
import FriendAnniversaryNotificationUtils from "FriendAnniversaryNotificationUtils" /* 18167 */;
import SettingBuilders_mod from "SettingBuilders" /* 12393 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let SettingBuilders = SettingBuilders_mod;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.BVO96v);
  },
  parent: MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableFriendAnniversaryNotifications.useSetting,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t["00TNo7"]);
  },
  onValueChange: FriendAnniversaryNotificationUtils.onFriendAnniversaryNotificationSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
SettingBuilders = SettingBuilders_mod;
const createToggle = SettingBuilders.createToggle;
const obj2 = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3395.KEDd8y);
  },
  useDescription: undefined,
  parent: MobileNotifSettings.MobileNotifSettings.NOTIF_CATEGORY_FRIENDS_ACTIVITY
};
const merged = Object.assign(toggle);
const toggle1 = createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendAnniversaryNotificationSetting.tsx");

export default toggle;
export const RedesignFriendAnniversaryNotificationSetting = toggle1;
