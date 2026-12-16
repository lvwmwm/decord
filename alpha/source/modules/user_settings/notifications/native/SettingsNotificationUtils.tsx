// Module ID: 17769
// Function ID: 17770
// Name: SettingsNotificationUtils
// Dependencies: [1382, 5267, 2]
// Exports: hasAndroidNotificationChannels

// Module 17769 (SettingsNotificationUtils)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let tmp;
const DeviceUtils = tmp(5267);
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
