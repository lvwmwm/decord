// Module ID: 12730
// Function ID: 12731
// Name: getIsAskToJoin
// Dependencies: [1071, 2]
// Exports: getIsAskToJoin

// Module 12730 (getIsAskToJoin)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const ActivityActionTypes = Constants.ActivityActionTypes;
const result = size.fileFinishedImporting("modules/activities/utils/getIsAskToJoin.tsx");

export function getIsAskToJoin(message) {
  const activity = message.activity;
  let type;
  if (activity != null) {
    type = activity.type;
  }
  return type === ActivityActionTypes.JOIN_REQUEST;
}
