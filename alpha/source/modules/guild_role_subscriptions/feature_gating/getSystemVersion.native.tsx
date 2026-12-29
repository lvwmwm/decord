// Module ID: 6323
// Function ID: 6324
// Name: getSystemVersion
// Dependencies: [5355, 2]
// Exports: getSystemVersion

// Module 6323 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
