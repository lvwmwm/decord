// Module ID: 10624
// Function ID: 10625
// Name: isGameActivity
// Dependencies: [5621, 2]
// Exports: default

// Module 10624 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5621 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
