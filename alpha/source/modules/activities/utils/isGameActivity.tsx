// Module ID: 10748
// Function ID: 10749
// Name: isGameActivity
// Dependencies: [5717, 2]
// Exports: default

// Module 10748 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5717 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
