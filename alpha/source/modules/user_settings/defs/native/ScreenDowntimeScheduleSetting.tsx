// Module ID: 17794
// Function ID: 17795
// Name: ScreenDowntimeScheduleSetting
// Dependencies: [8561, 17084, 8418, 11960, 1114, 5138, 17770, 2]

// Module 17794 (ScreenDowntimeScheduleSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5138 */;
import useUserLinks from "useUserLinks" /* 8418 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import useUserIsTeenAgeGroupDefault from "useUserIsTeenAgeGroup" /* 17084 */;
import MobileNotifSettings from "MobileNotifSettings" /* 17770 */;
import SettingBuilders_mod from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let SettingBuilders = SettingBuilders_mod;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.dxlHN2);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t["/071J7"]);
  },
  parent: MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableScreenDowntimeScheduleNotifications.useSetting,
  onValueChange(arg0) {
    const EnableScreenDowntimeScheduleNotifications = UserSettings.EnableScreenDowntimeScheduleNotifications;
    return EnableScreenDowntimeScheduleNotifications.updateSetting(arg0);
  },
  usePredicate() {
    let hasActiveParentLinks = useUserIsTeenAgeGroupDefault();
    const obj = useUserLinks;
    if (hasActiveParentLinks) {
      hasActiveParentLinks = obj.useHasActiveParentLinks();
    }
    return hasActiveParentLinks;
  }
};
const toggle = SettingBuilders.createToggle(obj);
SettingBuilders = SettingBuilders_mod;
const createToggle = SettingBuilders.createToggle;
const obj2 = { parent: MobileNotifSettings.MobileNotifSettings.NOTIF_CATEGORY_FRIENDS_ACTIVITY };
const merged = Object.assign(toggle);
const toggle1 = createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ScreenDowntimeScheduleSetting.tsx");

export default toggle;
export const RedesignScreenDowntimeScheduleSetting = toggle1;
