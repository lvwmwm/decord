// Module ID: 6242
// Function ID: 6243
// Name: getSystemVersion
// Dependencies: [5272, 2]
// Exports: getSystemVersion

// Module 6242 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5272 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
