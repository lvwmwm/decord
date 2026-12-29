// Module ID: 20113
// Function ID: 20114
// Name: getGamePlatform
// Dependencies: [5788, 16251, 8113, 2]
// Exports: default

// Module 20113 (getGamePlatform)
import ActivityTypes from "ActivityTypes" /* 5788 */;
import isOnXboxDefault from "isOnXbox" /* 16251 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/getGamePlatform.tsx");

export default function getGamePlatform(type) {
  let tmp = null;
  if (null != type) {
    tmp = null;
    if (null != type.type) {
      tmp = null;
      if (type.type === ActivityTypes.ActivityTypes.PLAYING) {
        let DESKTOP;
        if (isOnXboxDefault(type)) {
          DESKTOP = tmp2(8113).ActivityGamePlatforms.XBOX;
        } else if (null != type.platform) {
          DESKTOP = type.platform;
        } else {
          DESKTOP = tmp2(8113).ActivityGamePlatforms.DESKTOP;
        }
        tmp = DESKTOP;
      }
    }
  }
  return tmp;
};
