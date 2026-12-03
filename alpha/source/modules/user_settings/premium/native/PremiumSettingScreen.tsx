// Module ID: 16720
// Function ID: 16721
// Name: PremiumSettingScreen
// Dependencies: [19, 21, 7266, 1504, 7263, 10032, 2]
// Exports: default

// Module 16720 (PremiumSettingScreen)
import Fragment from "Fragment" /* 21 */;
import useNavigation from "useNavigation" /* 1504 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7263 */;
import useSettingNavigationRoute from "useSettingNavigationRoute" /* 7266 */;
import UserSettingsPremiumDefault from "UserSettingsPremium" /* 10032 */;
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
