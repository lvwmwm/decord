// Module ID: 8718
// Function ID: 8719
// Name: isPlayingGameActivity
// Dependencies: [2146, 6016, 8402, 2]
// Exports: default

// Module 8718 (isPlayingGameActivity)
import Constants from "Constants" /* 2146 */;
import ActivityTypes from "ActivityTypes" /* 6016 */;
import isEmbeddedActivityDefault from "isEmbeddedActivity" /* 8402 */;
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
