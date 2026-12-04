// Module ID: 16790
// Function ID: 16791
// Name: PremiumManageSubscriptionsSetting
// Dependencies: [19, 1071, 10101, 10130, 11686, 1113, 16791, 2178, 16789, 2]

// Module 16790 (PremiumManageSubscriptionsSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import PremiumUtils from "PremiumUtils" /* 2178 */;
import BlockedPaymentsCountryExperiment from "BlockedPaymentsCountryExperiment" /* 10101 */;
import SubscriptionIcon from "SubscriptionIcon" /* 16791 */;
import react from "react" /* 19 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["z5YcJ+"]);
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
