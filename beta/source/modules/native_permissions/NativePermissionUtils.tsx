// Module ID: 6536
// Function ID: 6537
// Name: NativePermissionUtils
// Dependencies: [6537, 6538, 6542, 2, 6539]

// Module 6536 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6537 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6538 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6539 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6542 */;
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
