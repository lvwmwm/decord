// Module ID: 10720
// Function ID: 10721
// Name: isGameActivity
// Dependencies: [5693, 2]
// Exports: default

// Module 10720 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5693 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
