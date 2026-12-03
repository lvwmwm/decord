// Module ID: 10412
// Function ID: 10413
// Name: isGameActivity
// Dependencies: [5538, 2]
// Exports: default

// Module 10412 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5538 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
