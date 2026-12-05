// Module ID: 6102
// Function ID: 6103
// Name: getSystemVersion
// Dependencies: [5143, 2]
// Exports: getSystemVersion

// Module 6102 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5143 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
