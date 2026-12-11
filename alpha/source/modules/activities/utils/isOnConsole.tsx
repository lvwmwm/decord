// Module ID: 15800
// Function ID: 15801
// Name: isOnConsole
// Dependencies: [15695, 15767, 2]
// Exports: default

// Module 15800 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15695 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15767 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
