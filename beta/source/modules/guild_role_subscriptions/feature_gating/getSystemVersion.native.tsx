// Module ID: 6105
// Function ID: 6106
// Name: getSystemVersion
// Dependencies: [5145, 2]
// Exports: getSystemVersion

// Module 6105 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5145 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
