// Module ID: 6252
// Function ID: 6253
// Name: getSystemVersion
// Dependencies: [5284, 2]
// Exports: getSystemVersion

// Module 6252 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5284 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
