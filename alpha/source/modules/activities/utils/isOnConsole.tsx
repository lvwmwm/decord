// Module ID: 16102
// Function ID: 16103
// Name: isOnConsole
// Dependencies: [15996, 16069, 2]
// Exports: default

// Module 16102 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15996 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16069 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
