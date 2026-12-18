// Module ID: 18401
// Function ID: 18402
// Name: DataAndPrivacySetting
// Dependencies: [19, 1071, 17179, 17182, 11993, 1114, 14836, 18402, 2]

// Module 18401 (DataAndPrivacySetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import ShieldLockIcon from "ShieldLockIcon" /* 14836 */;
import ConsentActionCreators from "ConsentActionCreators" /* 17179 */;
import RequestYourDataSetting from "RequestYourDataSetting" /* 17182 */;
import react from "react" /* 19 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.OAuOHD);
  },
  parent: null,
  IconComponent: ShieldLockIcon.ShieldLockIcon,
  screen: {
    route: UserSettingsSections.DATA_AND_PRIVACY,
    getComponent() {
      return require("DataAndPrivacyScreen").default;
    }
  },
  usePreNavigationAction() {
    return react.useCallback(() => {
      const obj = ConsentActionCreators;
      const consents = obj.fetchConsents();
      const obj2 = RequestYourDataSetting;
      const harvestStatus = obj2.fetchHarvestStatus();
      return true;
    }, []);
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/DataAndPrivacySetting.tsx");

export default route;
