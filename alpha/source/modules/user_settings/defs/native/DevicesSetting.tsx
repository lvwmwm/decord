// Module ID: 17469
// Function ID: 17470
// Name: DevicesSetting
// Dependencies: [1071, 12305, 1114, 17470, 17472, 2]

// Module 17469 (DevicesSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import LaptopPhoneIcon from "LaptopPhoneIcon" /* 17470 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["+1h0k/"]);
  },
  parent: null,
  IconComponent: LaptopPhoneIcon.LaptopPhoneIcon,
  screen: {
    route: UserSettingsSections.SESSIONS,
    getComponent() {
      return require("UserSettingsSessions").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/DevicesSetting.tsx");

export default route;
