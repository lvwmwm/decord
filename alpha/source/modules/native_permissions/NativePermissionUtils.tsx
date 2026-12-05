// Module ID: 6560
// Function ID: 6561
// Name: NativePermissionUtils
// Dependencies: [6561, 6562, 6566, 2, 6563]

// Module 6560 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6561 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6562 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6563 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6566 */;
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
