// Module ID: 19893
// Function ID: 19894
// Name: getGamePlatform
// Dependencies: [5708, 15872, 8024, 2]
// Exports: default

// Module 19893 (getGamePlatform)
import ActivityTypes from "ActivityTypes" /* 5708 */;
import isOnXboxDefault from "isOnXbox" /* 15872 */;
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
          DESKTOP = tmp2(8024).ActivityGamePlatforms.XBOX;
        } else if (null != type.platform) {
          DESKTOP = type.platform;
        } else {
          DESKTOP = tmp2(8024).ActivityGamePlatforms.DESKTOP;
        }
        tmp = DESKTOP;
      }
    }
  }
  return tmp;
};
