// Module ID: 17312
// Function ID: 17313
// Name: PremiumSettingScreen
// Dependencies: [19, 21, 7459, 1508, 7456, 10361, 2]
// Exports: default

// Module 17312 (PremiumSettingScreen)
import Fragment from "Fragment" /* 21 */;
import useNavigation from "useNavigation" /* 1508 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7456 */;
import useSettingNavigationRoute from "useSettingNavigationRoute" /* 7459 */;
import UserSettingsPremiumDefault from "UserSettingsPremium" /* 10361 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumSettingScreen.tsx");

export default function PremiumScreen() {
  const obj = useSettingNavigationRoute;
  const settingNavigationRoute = obj.useSettingNavigationRoute();
  const obj2 = useNavigation;
  const stackNavigation = obj2.useStackNavigation();
  let close;
  if (!stackNavigation.canGoBack()) {
    close = UserSettingsModalActionCreatorsDefault.close;
  }
  UserSettingsPremiumDefault;
  const merged = Object.assign(settingNavigationRoute.params);
  return <tmp5 onClose={close} />;
};
