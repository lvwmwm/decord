// Module ID: 14946
// Function ID: 14947
// Name: isOnConsole
// Dependencies: [14908, 14909, 2]
// Exports: default

// Module 14946 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 14908 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 14909 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
