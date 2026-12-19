// Module ID: 18008
// Function ID: 18009
// Name: ScreenDowntimeScheduleSetting
// Dependencies: [8558, 17298, 8415, 12146, 1114, 5127, 17984, 2]

// Module 18008 (ScreenDowntimeScheduleSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5127 */;
import useUserLinks from "useUserLinks" /* 8415 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import useUserIsTeenAgeGroupDefault from "useUserIsTeenAgeGroup" /* 17298 */;
import MobileNotifSettings from "MobileNotifSettings" /* 17984 */;
import SettingBuilders_mod from "SettingBuilders" /* 12146 */;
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
