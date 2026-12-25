// Module ID: 18118
// Function ID: 18119
// Name: SettingsNotificationUtils
// Dependencies: [1383, 5355, 2]
// Exports: hasAndroidNotificationChannels

// Module 18118 (SettingsNotificationUtils)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let tmp;
const DeviceUtils = tmp(5355);
const result = size.fileFinishedImporting("modules/user_settings/notifications/native/SettingsNotificationUtils.tsx");

export function hasAndroidNotificationChannels() {
  const obj = PlatformUtils;
  let isAndroidResult = obj.isAndroid();
  if (isAndroidResult) {
    const _parseInt = parseInt;
    const tmpResult = DeviceUtils;
    isAndroidResult = parseInt(tmpResult.getSystemVersion(), 10) >= 26;
  }
  return isAndroidResult;
}
