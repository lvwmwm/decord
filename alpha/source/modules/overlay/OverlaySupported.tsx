// Module ID: 16456
// Function ID: 16457
// Name: OverlaySupported
// Dependencies: [1383, 2]

// Module 16456 (OverlaySupported)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let flag = PlatformUtils.isPlatformEmbedded;
if (flag) {
  const _module = PlatformUtils;
  flag = _module.isWindows() || false;
  _module.isWindows() || false;
}
if (flag) {
  flag = false;
}
const result = size.fileFinishedImporting("modules/overlay/OverlaySupported.tsx");

export const IS_OVERLAY_DEV_ENV = false;
export const OVERLAY_SUPPORTED = flag;
