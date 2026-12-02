// Module ID: 17277
// Function ID: 17278
// Name: ShowDevToolsSetting
// Dependencies: [17278, 12029, 17275, 16089, 16415, 2]

// Module 17277 (ShowDevToolsSetting)
import DevToolsNavigator from "DevToolsNavigator" /* 16089 */;
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16415 */;
import StaffBadgeIcon from "StaffBadgeIcon" /* 17275 */;
import DevToolsScreens from "DevToolsScreens" /* 17278 */;
import SettingBuilders from "SettingBuilders" /* 12029 */;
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
