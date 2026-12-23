// Module ID: 10836
// Function ID: 10837
// Name: isGameActivity
// Dependencies: [5787, 2]
// Exports: default

// Module 10836 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5787 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
