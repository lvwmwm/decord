// Module ID: 17965
// Function ID: 17966
// Name: UpcomingServerEventNotificationSetting
// Dependencies: [8586, 17966, 11993, 1114, 5155, 17967, 2]

// Module 17965 (UpcomingServerEventNotificationSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5155 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import UpcomingServerEventExperiment from "UpcomingServerEventExperiment" /* 17966 */;
import UpcomingServerEventNotificationUtils from "UpcomingServerEventNotificationUtils" /* 17967 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.MCVmjA);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t.R0VpSW);
  },
  parent: MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableUpcomingServerEventNotifications.useSetting,
  onValueChange: UpcomingServerEventNotificationUtils.onUpcomingServerEventNotificationSettingsChanged,
  usePredicate: function useExperiment() {
    const obj = UpcomingServerEventExperiment;
    return obj.useUpcomingServerEventExperiment("tabsV2Settings").showSettingsToggle;
  }
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/UpcomingServerEventNotificationSetting.tsx");

export default toggle;
