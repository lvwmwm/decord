// Module ID: 6559
// Function ID: 6560
// Name: NativePermissionUtils
// Dependencies: [6560, 6561, 6565, 2, 6562]

// Module 6559 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6560 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6561 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6562 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6565 */;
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
