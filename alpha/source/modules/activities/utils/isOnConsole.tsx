// Module ID: 16312
// Function ID: 16313
// Name: isOnConsole
// Dependencies: [16201, 16280, 2]
// Exports: default

// Module 16312 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16201 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16280 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
