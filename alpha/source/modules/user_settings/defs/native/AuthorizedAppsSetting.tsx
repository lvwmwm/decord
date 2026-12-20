// Module ID: 17330
// Function ID: 17331
// Name: AuthorizedAppsSetting
// Dependencies: [8558, 1071, 12148, 1114, 7406, 17331, 2]

// Module 17330 (AuthorizedAppsSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import KeyIcon from "KeyIcon" /* 7406 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import SettingBuilders from "SettingBuilders" /* 12148 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["f6kk+r"]);
  },
  parent: MobileUserSettings.CONNECTIONS,
  IconComponent: KeyIcon.KeyIcon,
  unsearchable: true,
  screen: {
    route: UserSettingsSections.AUTHORIZED_APPS,
    getComponent() {
      return require("ConnectedAppsScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AuthorizedAppsSetting.tsx");

export default route;
