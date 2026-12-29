// Module ID: 6755
// Function ID: 6756
// Name: NativePermissionUtils
// Dependencies: [6756, 6757, 6761, 2, 6758]

// Module 6755 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6756 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6757 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6758 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6761 */;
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
