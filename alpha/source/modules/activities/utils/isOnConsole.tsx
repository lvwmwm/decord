// Module ID: 15729
// Function ID: 15730
// Name: isOnConsole
// Dependencies: [15622, 15696, 2]
// Exports: default

// Module 15729 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15622 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15696 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
