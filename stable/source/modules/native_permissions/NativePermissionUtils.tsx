// Module ID: 7931
// Function ID: 7932
// Name: NativePermissionUtils
// Dependencies: [7622, 7932, 7936, 2, 7933]

// Module 7931 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 7622 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 7932 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 7933 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 7936 */;
import size from "module_2" /* 2 */;

let _default;
const ProcessArgs = ProcessArgs2.ProcessArgs;
if (ProcessArgs.isDiscordTestSet()) {
  _default = nativePermissionDesktopNullUtils.default;
} else {
  _default = mobile_NativePermissionUtils.default;
}
const result = size.fileFinishedImporting("modules/native_permissions/NativePermissionUtils.tsx");

export default _default;
export const NativePermissionsRequestOptions = NativePermissionBaseUtils.NativePermissionsRequestOptions;
