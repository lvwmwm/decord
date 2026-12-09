// Module ID: 16435
// Function ID: 16436
// Name: ProfileCustomizationSetting
// Dependencies: [1071, 11778, 1113, 16436, 2]

// Module 16435 (ProfileCustomizationSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import SettingBuilders from "SettingBuilders" /* 11778 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.LYju5J);
  },
  parent: null,
  unsearchable: true,
  screen: {
    route: UserSettingsSections.PROFILE_CUSTOMIZATION,
    getComponent() {
      return require("ProfileCustomizationSettingScreenExperimentWrapper").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ProfileCustomizationSetting.tsx");

export default route;
