// Module ID: 18205
// Function ID: 18206
// Name: ChatSetting
// Dependencies: [1071, 12539, 1114, 18206, 18208, 2]

// Module 18205 (ChatSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import ImageTextIcon from "ImageTextIcon" /* 18206 */;
import SettingBuilders from "SettingBuilders" /* 12539 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["/VQax8"]);
  },
  parent: null,
  IconComponent: ImageTextIcon.ImageTextIcon,
  screen: {
    route: UserSettingsSections.TEXT,
    getComponent() {
      return require("SettingsChatScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ChatSetting.tsx");

export default route;
