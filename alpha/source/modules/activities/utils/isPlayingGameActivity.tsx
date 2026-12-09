// Module ID: 9325
// Function ID: 9326
// Name: isPlayingGameActivity
// Dependencies: [2150, 5587, 9322, 2]
// Exports: default

// Module 9325 (isPlayingGameActivity)
import Constants from "Constants" /* 2150 */;
import ActivityTypes from "ActivityTypes" /* 5587 */;
import isEmbeddedActivityDefault from "isEmbeddedActivity" /* 9322 */;
import size from "module_2" /* 2 */;

let closure_3 = Constants.XBOX_ACTIVITY_APPLICATION_ID;
const result = size.fileFinishedImporting("modules/activities/utils/isPlayingGameActivity.tsx");

export default function isPlayingGameActivity(application_id) {
  let tmp = null != application_id;
  if (tmp) {
    tmp = null != application_id.application_id && application_id.type === ActivityTypes.ActivityTypes.PLAYING && !isEmbeddedActivityDefault(application_id) && application_id.application_id !== closure_3;
    const tmp2 = null != application_id.application_id && application_id.type === ActivityTypes.ActivityTypes.PLAYING && !isEmbeddedActivityDefault(application_id) && application_id.application_id !== closure_3;
  }
  return tmp;
};
