// Module ID: 18211
// Function ID: 18212
// Name: ShowDevToolsSetting
// Dependencies: [18212, 12307, 18209, 16995, 14424, 2]

// Module 18211 (ShowDevToolsSetting)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 14424 */;
import DevToolsNavigator from "DevToolsNavigator" /* 16995 */;
import StaffBadgeIcon from "StaffBadgeIcon" /* 18209 */;
import DevToolsScreens from "DevToolsScreens" /* 18212 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
import size from "module_2" /* 2 */;

const obj = {
  useTitle() {
    return "Show Dev Tools";
  },
  parent: null,
  IconComponent: StaffBadgeIcon.StaffBadgeIcon,
  onPress: DevToolsNavigator.navigateToDevTools,
  usePredicate: useIsStaffOrDeveloperSettingPredicate.useStaffOrDeveloperSettingPredicate,
  useSearchTerms: function getAdditionalSearchTerms() {
    let values2;
    const items = [...values(DevToolsScreens.DevToolsScreens), ...values2(DevToolsScreens.PerformanceTestingScreens)];
    values2 = Object.values;
    return items.map((headerTitle) => headerTitle.headerTitle);
  },
  withArrow: true
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ShowDevToolsSetting.tsx");

export default pressable;
