// Module ID: 15589
// Function ID: 15590
// Name: isOnConsole
// Dependencies: [15483, 15556, 2]
// Exports: default

// Module 15589 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15483 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15556 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
