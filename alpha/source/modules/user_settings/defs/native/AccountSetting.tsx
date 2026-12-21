// Module ID: 17057
// Function ID: 17058
// Name: AccountSetting
// Dependencies: [1071, 12191, 1114, 10766, 17058, 2]

// Module 17057 (AccountSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import UserCircleIcon from "UserCircleIcon" /* 10766 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["ldCE/p"]);
  },
  parent: null,
  IconComponent: UserCircleIcon.UserCircleIcon,
  screen: {
    route: UserSettingsSections.ACCOUNT,
    getComponent() {
      return require("SettingsAccountScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AccountSetting.tsx");

export default route;
