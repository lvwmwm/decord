// Module ID: 6224
// Function ID: 6225
// Name: getSystemVersion
// Dependencies: [5256, 2]
// Exports: getSystemVersion

// Module 6224 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5256 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
