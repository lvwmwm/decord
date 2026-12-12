// Module ID: 6589
// Function ID: 6590
// Name: NativePermissionUtils
// Dependencies: [6590, 6591, 6595, 2, 6592]

// Module 6589 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6590 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6591 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6592 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6595 */;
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
