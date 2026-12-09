// Module ID: 15907
// Function ID: 15908
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1381, 15908, 4996, 2]
// Exports: default

// Module 15907 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import DiscordNativeDefault from "DiscordNative" /* 4996 */;
import _modDef15908 from "module_15908" /* 15908 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef15908.satisfies;
    _modDef15908;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
