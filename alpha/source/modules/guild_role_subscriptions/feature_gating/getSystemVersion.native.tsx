// Module ID: 6106
// Function ID: 6107
// Name: getSystemVersion
// Dependencies: [5146, 2]
// Exports: getSystemVersion

// Module 6106 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5146 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
