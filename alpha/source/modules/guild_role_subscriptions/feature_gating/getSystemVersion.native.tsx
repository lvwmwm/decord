// Module ID: 6157
// Function ID: 6158
// Name: getSystemVersion
// Dependencies: [5199, 2]
// Exports: getSystemVersion

// Module 6157 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5199 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
