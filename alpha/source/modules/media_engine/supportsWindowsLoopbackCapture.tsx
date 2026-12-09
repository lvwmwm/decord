// Module ID: 15948
// Function ID: 15949
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1381, 15949, 5014, 2]
// Exports: default

// Module 15948 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import DiscordNativeDefault from "DiscordNative" /* 5014 */;
import _modDef15949 from "module_15949" /* 15949 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef15949.satisfies;
    _modDef15949;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
