// Module ID: 10834
// Function ID: 10835
// Name: isGameActivity
// Dependencies: [5785, 2]
// Exports: default

// Module 10834 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5785 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
