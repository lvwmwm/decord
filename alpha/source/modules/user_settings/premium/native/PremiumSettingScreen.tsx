// Module ID: 16787
// Function ID: 16788
// Name: PremiumSettingScreen
// Dependencies: [19, 21, 7331, 1505, 7328, 10097, 2]
// Exports: default

// Module 16787 (PremiumSettingScreen)
import Fragment from "Fragment" /* 21 */;
import useNavigation from "useNavigation" /* 1505 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7328 */;
import useSettingNavigationRoute from "useSettingNavigationRoute" /* 7331 */;
import UserSettingsPremiumDefault from "UserSettingsPremium" /* 10097 */;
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
