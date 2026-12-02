// Module ID: 16558
// Function ID: 16559
// Name: PremiumManageSubscriptionsSetting
// Dependencies: [19, 1071, 9167, 9362, 14327, 1112, 12029, 16559, 2175, 16557, 2]

// Module 16558 (PremiumManageSubscriptionsSetting)
import Constants from "Constants" /* 1071 */;
import PremiumUtils from "PremiumUtils" /* 2175 */;
import BlockedPaymentsCountryExperiment from "BlockedPaymentsCountryExperiment" /* 9167 */;
import MapleSyrupExperiments from "MapleSyrupExperiments" /* 14327 */;
import SubscriptionIcon from "SubscriptionIcon" /* 16559 */;
import react from "react" /* 19 */;
import SettingBuilders from "SettingBuilders" /* 12029 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
let obj = {
  useTitle() {
    let stringResult;
    const obj = MapleSyrupExperiments;
    const mapleSyrup2Treatment = obj.useMapleSyrup2Treatment("useTitle");
    if ("A" === mapleSyrup2Treatment) {
      const intl3 = tmp(1112).intl;
      stringResult = intl3.string(tmp(1112).t.XFZr3P);
    } else if ("B" === mapleSyrup2Treatment) {
      const intl2 = tmp(1112).intl;
      stringResult = intl2.string(tmp(1112).t.Gl5dnA);
    } else {
      const intl = tmp(1112).intl;
      stringResult = intl.string(tmp(1112).t["z5YcJ+"]);
    }
    return stringResult;
  },
  parent: null,
  IconComponent: SubscriptionIcon.SubscriptionIcon,
  usePreNavigationAction: function useCanNavigateToPaymentSetting() {
    return react.useCallback(() => {
      const obj = BlockedPaymentsCountryExperiment;
      const isPaymentsBlocked = obj.getIsPaymentsBlocked();
      let flag = !isPaymentsBlocked;
      const tmp = dependencyMap;
      if (isPaymentsBlocked) {
        require("openBlockedPaymentsCountryActionSheet")();
        flag = false;
      }
      return flag;
    }, []);
  },
  usePredicate: PremiumUtils.useHasPremiumSubscriptionToDisplay,
  screen: {
    route: UserSettingsSections.PREMIUM_MANAGE_PLAN,
    getComponent() {
      return require("PremiumManagePlanScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/PremiumManageSubscriptionsSetting.tsx");

export default route;
