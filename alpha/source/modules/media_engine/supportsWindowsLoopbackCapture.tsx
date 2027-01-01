// Module ID: 16652
// Function ID: 16653
// Name: supportsWindowsLoopbackCapture
// Dependencies: [1383, 16653, 5212, 2]
// Exports: default

// Module 16652 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import DiscordNativeDefault from "DiscordNative" /* 5212 */;
import _modDef16653 from "module_16653" /* 16653 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  const obj = PlatformUtils;
  let isWindowsResult = obj.isWindows();
  if (isWindowsResult) {
    const satisfies = _modDef16653.satisfies;
    _modDef16653;
    const tmp5 = DiscordNativeDefault;
    let release;
    if (tmp5 != null) {
      release = tmp5.os.release;
    }
    isWindowsResult = satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};
