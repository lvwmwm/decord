// Module ID: 10575
// Function ID: 10576
// Name: isGameActivity
// Dependencies: [5573, 2]
// Exports: default

// Module 10575 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5573 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
