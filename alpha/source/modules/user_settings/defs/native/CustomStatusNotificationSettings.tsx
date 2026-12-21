// Module ID: 17995
// Function ID: 17996
// Name: CustomStatusNotificationSettings
// Dependencies: [8558, 1071, 5244, 5127, 1198, 1259, 12191, 1114, 2]
// Exports: onChange

// Module 17995 (CustomStatusNotificationSettings)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1198 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import UserSettings from "UserSettings" /* 5127 */;
import NotificationConstants from "NotificationConstants" /* 5244 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

function onChange(custom_status_push_notifications) {
  const CustomStatusPushNotifications = UserSettings.CustomStatusPushNotifications;
  const updateSetting = CustomStatusPushNotifications.updateSetting;
  const CustomStatusPushNotificationType = preloaded_user_settings.CustomStatusPushNotificationType;
  updateSetting(custom_status_push_notifications ? CustomStatusPushNotificationType.STATUS_PUSH_ENABLED : CustomStatusPushNotificationType.STATUS_PUSH_DISABLED);
  const obj = AnalyticsUtilsDefault;
  const obj2 = { update_type: constants.ACCOUNT, custom_status_push_notifications };
  obj.track(AnalyticEvents.NOTIFICATION_SETTINGS_UPDATED, obj2);
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
const AnalyticEvents = Constants.AnalyticEvents;
const constants = NotificationConstants.NotificationSettingsUpdateType;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.PTtxi9);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t["/+OQEs"]);
  },
  parent: MobileUserSettings.NOTIFICATIONS,
  useValue() {
    const CustomStatusPushNotifications = UserSettings.CustomStatusPushNotifications;
    const setting = CustomStatusPushNotifications.useSetting();
    return setting !== preloaded_user_settings.CustomStatusPushNotificationType.STATUS_PUSH_DISABLED;
  },
  onValueChange: onChange
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/CustomStatusNotificationSettings.tsx");

export default toggle;
export { onChange };
