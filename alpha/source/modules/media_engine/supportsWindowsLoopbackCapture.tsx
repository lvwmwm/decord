// Module ID: 16036
// Function ID: 16037
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1381, 16037, 5054, 2]
// Exports: default

// Module 16036 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import DiscordNativeDefault from "DiscordNative" /* 5054 */;
import _modDef16037 from "module_16037" /* 16037 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef16037.satisfies;
    _modDef16037;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
