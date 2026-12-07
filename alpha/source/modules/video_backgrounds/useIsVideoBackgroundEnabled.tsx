// Module ID: 14358
// Function ID: 14359
// Name: useIsVideoBackgroundEnabled
// Dependencies: [5585, 14359, 1381, 2]
// Exports: default

// Module 14358 (useIsVideoBackgroundEnabled)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import VirtualBackgroundsIosExperimentDefault from "VirtualBackgroundsIosExperiment" /* 5585 */;
import useIsVideoBackgroundSupportedDefault from "useIsVideoBackgroundSupported" /* 14359 */;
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
