// Module ID: 6065
// Function ID: 6066
// Name: getSystemVersion
// Dependencies: [5111, 2]
// Exports: getSystemVersion

// Module 6065 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5111 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
