// Module ID: 15938
// Function ID: 15939
// Name: isOnConsole
// Dependencies: [15832, 15905, 2]
// Exports: default

// Module 15938 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15832 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15905 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
