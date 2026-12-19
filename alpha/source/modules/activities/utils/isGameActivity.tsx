// Module ID: 10721
// Function ID: 10722
// Name: isGameActivity
// Dependencies: [5689, 2]
// Exports: default

// Module 10721 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5689 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
