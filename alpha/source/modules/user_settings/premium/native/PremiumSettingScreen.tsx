// Module ID: 17157
// Function ID: 17158
// Name: PremiumSettingScreen
// Dependencies: [19, 21, 7434, 1507, 7431, 10333, 2]
// Exports: default

// Module 17157 (PremiumSettingScreen)
import Fragment from "Fragment" /* 21 */;
import useNavigation from "useNavigation" /* 1507 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7431 */;
import useSettingNavigationRoute from "useSettingNavigationRoute" /* 7434 */;
import UserSettingsPremiumDefault from "UserSettingsPremium" /* 10333 */;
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
