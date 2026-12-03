// Module ID: 6495
// Function ID: 6496
// Name: NativePermissionUtils
// Dependencies: [6496, 6497, 6501, 2, 6498]

// Module 6495 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6496 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6497 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6498 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6501 */;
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
