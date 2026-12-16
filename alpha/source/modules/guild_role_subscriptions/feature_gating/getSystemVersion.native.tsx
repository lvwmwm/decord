// Module ID: 6227
// Function ID: 6228
// Name: getSystemVersion
// Dependencies: [5267, 2]
// Exports: getSystemVersion

// Module 6227 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
