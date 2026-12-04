// Module ID: 6129
// Function ID: 6130
// Name: getSystemVersion
// Dependencies: [5175, 2]
// Exports: getSystemVersion

// Module 6129 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
