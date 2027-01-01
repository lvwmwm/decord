// Module ID: 16462
// Function ID: 16463
// Name: isOnConsole
// Dependencies: [16355, 16430, 2]
// Exports: default

// Module 16462 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16355 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16430 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
