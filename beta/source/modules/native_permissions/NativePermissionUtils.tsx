// Module ID: 6534
// Function ID: 6535
// Name: NativePermissionUtils
// Dependencies: [6535, 6536, 6540, 2, 6537]

// Module 6534 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6535 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6536 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6537 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6540 */;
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
