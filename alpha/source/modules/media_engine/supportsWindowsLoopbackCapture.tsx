// Module ID: 16359
// Function ID: 16360
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1382, 16360, 5113, 2]
// Exports: default

// Module 16359 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DiscordNativeDefault from "DiscordNative" /* 5113 */;
import _modDef16360 from "module_16360" /* 16360 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef16360.satisfies;
    _modDef16360;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
