// Module ID: 15940
// Function ID: 15941
// Name: isOnConsole
// Dependencies: [15834, 15907, 2]
// Exports: default

// Module 15940 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15834 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15907 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
