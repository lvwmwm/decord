// Module ID: 6588
// Function ID: 6589
// Name: NativePermissionUtils
// Dependencies: [6589, 6590, 6594, 2, 6591]

// Module 6588 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6589 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6590 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6591 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6594 */;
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
