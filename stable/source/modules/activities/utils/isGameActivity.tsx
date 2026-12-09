// Module ID: 11432
// Function ID: 11433
// Name: isGameActivity
// Dependencies: [6073, 2]
// Exports: default

// Module 11432 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 6073 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
