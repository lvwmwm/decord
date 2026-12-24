// Module ID: 18145
// Function ID: 18146
// Name: UpcomingServerEventNotificationSetting
// Dependencies: [8656, 18146, 12305, 1114, 5224, 18147, 2]

// Module 18145 (UpcomingServerEventNotificationSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5224 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import UpcomingServerEventExperiment from "UpcomingServerEventExperiment" /* 18146 */;
import UpcomingServerEventNotificationUtils from "UpcomingServerEventNotificationUtils" /* 18147 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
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
