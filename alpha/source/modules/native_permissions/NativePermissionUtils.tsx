// Module ID: 6585
// Function ID: 6586
// Name: NativePermissionUtils
// Dependencies: [6586, 6587, 6591, 2, 6588]

// Module 6585 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6586 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6587 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6588 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6591 */;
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
