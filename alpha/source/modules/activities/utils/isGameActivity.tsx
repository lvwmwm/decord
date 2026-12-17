// Module ID: 10730
// Function ID: 10731
// Name: isGameActivity
// Dependencies: [5708, 2]
// Exports: default

// Module 10730 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5708 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
