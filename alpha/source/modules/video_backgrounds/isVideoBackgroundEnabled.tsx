// Module ID: 5801
// Function ID: 5802
// Name: isVideoBackgroundEnabled
// Dependencies: [5802, 1383, 5803, 2]
// Exports: default

// Module 5801 (isVideoBackgroundEnabled)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import isVideoBackgroundSupportedDefault from "isVideoBackgroundSupported" /* 5802 */;
import size from "module_2" /* 2 */;

let tmp;
const VirtualBackgroundsIosExperimentDefault = tmp(5803);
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
