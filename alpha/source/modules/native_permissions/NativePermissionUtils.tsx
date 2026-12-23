// Module ID: 6752
// Function ID: 6753
// Name: NativePermissionUtils
// Dependencies: [6753, 6754, 6758, 2, 6755]

// Module 6752 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6753 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6754 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6755 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6758 */;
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
