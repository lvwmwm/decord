// Module ID: 6551
// Function ID: 6552
// Name: NativePermissionUtils
// Dependencies: [6552, 6553, 6557, 2, 6554]

// Module 6551 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6552 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6553 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6554 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6557 */;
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
