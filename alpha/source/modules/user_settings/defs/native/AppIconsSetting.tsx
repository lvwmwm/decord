// Module ID: 18151
// Function ID: 18152
// Name: AppIconsSetting
// Dependencies: [1071, 12305, 1114, 18152, 14485, 18153, 2]

// Module 18151 (AppIconsSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import AppIconUtils from "AppIconUtils" /* 14485 */;
import SettingsItemAppIconDefault from "SettingsItemAppIcon" /* 18152 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.N4YDao);
  },
  parent: null,
  IconComponent: SettingsItemAppIconDefault,
  usePredicate() {
    const obj = AppIconUtils;
    return obj.isAppIconsSupported();
  },
  screen: {
    route: UserSettingsSections.APP_ICONS,
    getComponent() {
      return require("UserSettingsAppIcons").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AppIconsSetting.tsx");

export default route;
