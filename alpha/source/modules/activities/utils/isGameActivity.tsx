// Module ID: 10588
// Function ID: 10589
// Name: isGameActivity
// Dependencies: [5587, 2]
// Exports: default

// Module 10588 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5587 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
