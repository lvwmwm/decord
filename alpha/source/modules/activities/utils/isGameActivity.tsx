// Module ID: 10641
// Function ID: 10642
// Name: isGameActivity
// Dependencies: [5624, 2]
// Exports: default

// Module 10641 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5624 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
