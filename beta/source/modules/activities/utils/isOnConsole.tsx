// Module ID: 15715
// Function ID: 15716
// Name: isOnConsole
// Dependencies: [15608, 15682, 2]
// Exports: default

// Module 15715 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15608 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15682 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
