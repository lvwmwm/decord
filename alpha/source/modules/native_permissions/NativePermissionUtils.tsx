// Module ID: 6656
// Function ID: 6657
// Name: NativePermissionUtils
// Dependencies: [6657, 6658, 6662, 2, 6659]

// Module 6656 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6657 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6658 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6659 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6662 */;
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
