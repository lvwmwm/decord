// Module ID: 11909
// Function ID: 11910
// Name: PremiumMarketingUtil
// Dependencies: [1071, 8168, 8288, 1098, 2]
// Exports: navigateToNitroHomePage, navigateToPremiumHomePage

// Module 11909 (PremiumMarketingUtil)
import router_utils from "router_utils" /* 1098 */;
import openUserSettings from "openUserSettings" /* 8168 */;
import LayerActionCreators from "LayerActionCreators" /* 8288 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
({ Routes: c2, UserSettingsSections: c3 } = Constants);
const result = size.fileFinishedImporting("modules/premium/PremiumMarketingUtil.tsx");

export function navigateToPremiumHomePage() {
  const obj = { screen: constants2.PREMIUM };
  openUserSettings.openUserSettings(obj);
}
export function navigateToNitroHomePage(fn) {
  if (fn != null) {
    fn();
  }
  const obj = LayerActionCreators;
  obj.popLayer();
  const obj2 = router_utils;
  obj2.transitionTo(constants.APPLICATION_STORE);
}
