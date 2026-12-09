// Module ID: 16949
// Function ID: 16950
// Name: ClipsSetting
// Dependencies: [1071, 11818, 1113, 16950, 16952, 2]

// Module 16949 (ClipsSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import ClipsIcon from "ClipsIcon" /* 16950 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.z2jK6X);
  },
  parent: null,
  IconComponent: ClipsIcon.ClipsIcon,
  screen: {
    route: UserSettingsSections.CLIPS,
    getComponent() {
      return require("SettingsClipsScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ClipsSetting.tsx");

export default route;
