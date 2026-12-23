// Module ID: 6320
// Function ID: 6321
// Name: getSystemVersion
// Dependencies: [5353, 2]
// Exports: getSystemVersion

// Module 6320 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5353 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
