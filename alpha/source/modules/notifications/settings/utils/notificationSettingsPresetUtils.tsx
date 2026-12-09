// Module ID: 8250
// Function ID: 8251
// Name: notificationSettingsPresetUtils
// Dependencies: [1071, 6064, 5978, 2]
// Exports: presetFromSettings

// Module 8250 (notificationSettingsPresetUtils)
import Constants from "Constants" /* 1071 */;
import merged5 from "merged5" /* 5978 */;
import ReadStateConstants from "ReadStateConstants" /* 6064 */;
import size from "module_2" /* 2 */;

const UserNotificationSettings = Constants.UserNotificationSettings;
const UnreadSetting = ReadStateConstants.UnreadSetting;
const Presets = { ALL_MESSAGES: "all_messages", MENTIONS: "mentions", NOTHING: "nothing", CUSTOM: "custom" };
const result = size.fileFinishedImporting("modules/notifications/settings/utils/notificationSettingsPresetUtils.tsx");

export { Presets };
export function presetFromSettings(unreadSetting, UserGuildSettingsStore) {
  let constants;
  const items = [UserGuildSettingsStore, unreadSetting];
  const str = merged5;
  const match = str.match(items);
  const items1 = [UserNotificationSettings.ALL_MESSAGES, UnreadSetting.ALL_MESSAGES];
  const items2 = [UserNotificationSettings.ONLY_MENTIONS, UnreadSetting.UNSET];
  const items3 = [UserNotificationSettings.ONLY_MENTIONS, UnreadSetting.ONLY_MENTIONS];
  const withResult = match.with(items1, () => constants.ALL_MESSAGES);
  const items4 = [UserNotificationSettings.NO_MESSAGES, UnreadSetting.UNSET];
  const withResult1 = withResult.with(items2, () => constants.MENTIONS);
  const items5 = [UserNotificationSettings.NO_MESSAGES, UnreadSetting.ONLY_MENTIONS];
  const withResult2 = withResult1.with(items3, () => constants.MENTIONS);
  const withResult3 = withResult2.with(items4, () => constants.NOTHING);
  const withResult4 = withResult3.with(items5, () => constants.NOTHING);
  return withResult4.otherwise(() => constants.CUSTOM);
}
