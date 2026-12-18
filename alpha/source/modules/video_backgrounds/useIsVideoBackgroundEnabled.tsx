// Module ID: 14625
// Function ID: 14626
// Name: useIsVideoBackgroundEnabled
// Dependencies: [5732, 14626, 1382, 2]
// Exports: default

// Module 14625 (useIsVideoBackgroundEnabled)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import VirtualBackgroundsIosExperimentDefault from "VirtualBackgroundsIosExperiment" /* 5732 */;
import useIsVideoBackgroundSupportedDefault from "useIsVideoBackgroundSupported" /* 14626 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/video_backgrounds/useIsVideoBackgroundEnabled.tsx");

export default function useIsVideoBackgroundEnabled(location) {
  const obj = VirtualBackgroundsIosExperimentDefault;
  const obj2 = { location };
  const enabled = obj.useConfig(obj2).enabled;
  let tmp2 = useIsVideoBackgroundSupportedDefault();
  if (tmp2) {
    const obj3 = PlatformUtils;
    const isIOSResult = obj3.isIOS();
    let tmp5 = !isIOSResult;
    if (isIOSResult) {
      tmp5 = enabled;
    }
    tmp2 = tmp5;
  }
  return tmp2;
};
