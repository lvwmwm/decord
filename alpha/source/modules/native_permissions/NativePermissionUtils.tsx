// Module ID: 6659
// Function ID: 6660
// Name: NativePermissionUtils
// Dependencies: [6660, 6661, 6665, 2, 6662]

// Module 6659 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6660 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6661 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6662 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6665 */;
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
