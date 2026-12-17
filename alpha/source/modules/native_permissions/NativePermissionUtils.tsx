// Module ID: 6674
// Function ID: 6675
// Name: NativePermissionUtils
// Dependencies: [6675, 6676, 6680, 2, 6677]

// Module 6674 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6675 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6676 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6677 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6680 */;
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
