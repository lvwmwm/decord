// Module ID: 6754
// Function ID: 6755
// Name: NativePermissionUtils
// Dependencies: [6755, 6756, 6760, 2, 6757]

// Module 6754 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6755 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6756 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6757 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6760 */;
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
