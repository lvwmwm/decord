// Module ID: 6154
// Function ID: 6155
// Name: getSystemVersion
// Dependencies: [5195, 2]
// Exports: getSystemVersion

// Module 6154 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5195 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
