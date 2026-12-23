// Module ID: 18129
// Function ID: 18130
// Name: FriendAnniversaryNotificationSetting
// Dependencies: [8656, 12305, 1114, 5224, 18130, 3393, 18107, 2]

// Module 18129 (FriendAnniversaryNotificationSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3393 from "module_3393" /* 3393 */;
import UserSettings from "UserSettings" /* 5224 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import MobileNotifSettings from "MobileNotifSettings" /* 18107 */;
import FriendAnniversaryNotificationUtils from "FriendAnniversaryNotificationUtils" /* 18130 */;
import SettingBuilders_mod from "SettingBuilders" /* 12305 */;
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
    return intl.string(_modDef3393.KEDd8y);
  },
  useDescription: undefined,
  parent: MobileNotifSettings.MobileNotifSettings.NOTIF_CATEGORY_FRIENDS_ACTIVITY
};
const merged = Object.assign(toggle);
const toggle1 = createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendAnniversaryNotificationSetting.tsx");

export default toggle;
export const RedesignFriendAnniversaryNotificationSetting = toggle1;
