// Module ID: 18133
// Function ID: 18134
// Name: ScreenDowntimeScheduleSetting
// Dependencies: [8658, 17423, 8515, 12307, 1114, 5226, 18109, 2]

// Module 18133 (ScreenDowntimeScheduleSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5226 */;
import useUserLinks from "useUserLinks" /* 8515 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import useUserIsTeenAgeGroupDefault from "useUserIsTeenAgeGroup" /* 17423 */;
import MobileNotifSettings from "MobileNotifSettings" /* 18109 */;
import SettingBuilders_mod from "SettingBuilders" /* 12307 */;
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
