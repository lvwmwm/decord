// Module ID: 6980
// Function ID: 6981
// Name: getSystemVersion
// Dependencies: [5058, 2]
// Exports: getSystemVersion

// Module 6980 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5058 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
