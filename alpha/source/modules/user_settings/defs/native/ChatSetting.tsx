// Module ID: 18088
// Function ID: 18089
// Name: ChatSetting
// Dependencies: [1071, 12313, 1114, 18089, 18091, 2]

// Module 18088 (ChatSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import ImageTextIcon from "ImageTextIcon" /* 18089 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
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
