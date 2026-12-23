// Module ID: 5800
// Function ID: 5801
// Name: isVideoBackgroundEnabled
// Dependencies: [5801, 1383, 5802, 2]
// Exports: default

// Module 5800 (isVideoBackgroundEnabled)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import isVideoBackgroundSupportedDefault from "isVideoBackgroundSupported" /* 5801 */;
import size from "module_2" /* 2 */;

let tmp;
const VirtualBackgroundsIosExperimentDefault = tmp(5802);
const result = size.fileFinishedImporting("modules/video_backgrounds/isVideoBackgroundEnabled.tsx");

export default function isVideoBackgroundEnabled(location) {
  let tmp3 = isVideoBackgroundSupportedDefault();
  if (tmp3) {
    const obj = PlatformUtils;
    const isIOSResult = obj.isIOS();
    let enabled = !isIOSResult;
    if (isIOSResult) {
      const obj2 = { location };
      const tmpResult = VirtualBackgroundsIosExperimentDefault;
      enabled = tmpResult.getConfig(obj2).enabled;
    }
    tmp3 = enabled;
  }
  return tmp3;
};
