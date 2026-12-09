// Module ID: 10565
// Function ID: 10566
// Name: isGameActivity
// Dependencies: [5570, 2]
// Exports: default

// Module 10565 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5570 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
