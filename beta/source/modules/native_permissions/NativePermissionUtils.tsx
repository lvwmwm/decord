// Module ID: 7874
// Function ID: 7875
// Name: NativePermissionUtils
// Dependencies: [7565, 7875, 7879, 2, 7876]

// Module 7874 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 7565 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 7875 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 7876 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 7879 */;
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
