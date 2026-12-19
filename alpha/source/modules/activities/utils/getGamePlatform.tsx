// Module ID: 19935
// Function ID: 19936
// Name: getGamePlatform
// Dependencies: [5689, 16054, 8010, 2]
// Exports: default

// Module 19935 (getGamePlatform)
import ActivityTypes from "ActivityTypes" /* 5689 */;
import isOnXboxDefault from "isOnXbox" /* 16054 */;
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
          DESKTOP = tmp2(8010).ActivityGamePlatforms.XBOX;
        } else if (null != type.platform) {
          DESKTOP = type.platform;
        } else {
          DESKTOP = tmp2(8010).ActivityGamePlatforms.DESKTOP;
        }
        tmp = DESKTOP;
      }
    }
  }
  return tmp;
};
