// Module ID: 16448
// Function ID: 16449
// Name: isOnConsole
// Dependencies: [16341, 16416, 2]
// Exports: default

// Module 16448 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16341 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16416 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
