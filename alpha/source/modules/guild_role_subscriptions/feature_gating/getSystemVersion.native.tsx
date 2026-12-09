// Module ID: 6120
// Function ID: 6121
// Name: getSystemVersion
// Dependencies: [5161, 2]
// Exports: getSystemVersion

// Module 6120 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5161 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
