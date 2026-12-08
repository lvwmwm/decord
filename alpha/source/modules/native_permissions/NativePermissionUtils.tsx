// Module ID: 6537
// Function ID: 6538
// Name: NativePermissionUtils
// Dependencies: [6538, 6539, 6543, 2, 6540]

// Module 6537 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6538 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6539 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6540 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6543 */;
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
