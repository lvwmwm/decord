// Module ID: 5722
// Function ID: 5723
// Name: isVideoBackgroundSupported
// Dependencies: [2139, 5526, 2]
// Exports: default

// Module 5722 (isVideoBackgroundSupported)
import Constants from "Constants" /* 5526 */;
import MediaEngineStore from "MediaEngineStore" /* 2139 */;
import size from "module_2" /* 2 */;

const Features = Constants.Features;
const result = size.fileFinishedImporting("modules/video_backgrounds/isVideoBackgroundSupported.tsx");

export default function isVideoBackgroundSupported() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = MediaEngineStore;
  }
  let supportsResult = obj.supports(Features.VIDEO_BACKGROUND_FILTER);
  if (supportsResult) {
    const _Object = Object;
    supportsResult = Object.values(obj.getVideoDevices()).length > 0;
  }
  return supportsResult;
};
