// Module ID: 6533
// Function ID: 6534
// Name: NativePermissionUtils
// Dependencies: [6534, 6535, 6539, 2, 6536]

// Module 6533 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6534 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6535 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6536 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6539 */;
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
