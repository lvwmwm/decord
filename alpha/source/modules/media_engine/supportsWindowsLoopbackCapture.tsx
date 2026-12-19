// Module ID: 16351
// Function ID: 16352
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1382, 16352, 5113, 2]
// Exports: default

// Module 16351 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DiscordNativeDefault from "DiscordNative" /* 5113 */;
import _modDef16352 from "module_16352" /* 16352 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef16352.satisfies;
    _modDef16352;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
