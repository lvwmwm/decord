// Module ID: 11374
// Function ID: 11375
// Name: isGameActivity
// Dependencies: [6015, 2]
// Exports: default

// Module 11374 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 6015 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
