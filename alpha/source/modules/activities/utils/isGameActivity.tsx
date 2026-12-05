// Module ID: 10479
// Function ID: 10480
// Name: isGameActivity
// Dependencies: [5602, 2]
// Exports: default

// Module 10479 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5602 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
