// Module ID: 10633
// Function ID: 10634
// Name: isGameActivity
// Dependencies: [5624, 2]
// Exports: default

// Module 10633 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5624 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
