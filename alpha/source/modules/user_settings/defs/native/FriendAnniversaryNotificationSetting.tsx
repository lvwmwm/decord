// Module ID: 17427
// Function ID: 17428
// Name: FriendAnniversaryNotificationSetting
// Dependencies: [8444, 11686, 1113, 5043, 17428, 3302, 17405, 2]

// Module 17427 (FriendAnniversaryNotificationSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3302 from "module_3302" /* 3302 */;
import UserSettings from "UserSettings" /* 5043 */;
import SettingsConstants from "SettingsConstants" /* 8444 */;
import MobileNotifSettings from "MobileNotifSettings" /* 17405 */;
import FriendAnniversaryNotificationUtils from "FriendAnniversaryNotificationUtils" /* 17428 */;
import SettingBuilders_mod from "SettingBuilders" /* 11686 */;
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
    return intl.string(_modDef3302.KEDd8y);
  },
  useDescription: undefined,
  parent: MobileNotifSettings.MobileNotifSettings.NOTIF_CATEGORY_FRIENDS_ACTIVITY
};
const merged = Object.assign(toggle);
const toggle1 = createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendAnniversaryNotificationSetting.tsx");

export default toggle;
export const RedesignFriendAnniversaryNotificationSetting = toggle1;
