// Module ID: 10567
// Function ID: 10568
// Name: isGameActivity
// Dependencies: [5572, 2]
// Exports: default

// Module 10567 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
