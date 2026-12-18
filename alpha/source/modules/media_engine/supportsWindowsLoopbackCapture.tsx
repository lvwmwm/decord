// Module ID: 16294
// Function ID: 16295
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1382, 16295, 5141, 2]
// Exports: default

// Module 16294 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DiscordNativeDefault from "DiscordNative" /* 5141 */;
import _modDef16295 from "module_16295" /* 16295 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef16295.satisfies;
    _modDef16295;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
