// Module ID: 17671
// Function ID: 17672
// Name: SettingsNotificationUtils
// Dependencies: [1381, 5201, 2]
// Exports: hasAndroidNotificationChannels

// Module 17671 (SettingsNotificationUtils)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let tmp;
const DeviceUtils = tmp(5201);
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
