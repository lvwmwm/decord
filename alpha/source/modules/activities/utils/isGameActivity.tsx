// Module ID: 10838
// Function ID: 10839
// Name: isGameActivity
// Dependencies: [5788, 2]
// Exports: default

// Module 10838 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5788 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
