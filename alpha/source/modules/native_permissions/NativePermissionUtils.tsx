// Module ID: 6684
// Function ID: 6685
// Name: NativePermissionUtils
// Dependencies: [6685, 6686, 6690, 2, 6687]

// Module 6684 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6685 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6686 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6687 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6690 */;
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
