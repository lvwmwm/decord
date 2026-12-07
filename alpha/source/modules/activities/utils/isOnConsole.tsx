// Module ID: 15716
// Function ID: 15717
// Name: isOnConsole
// Dependencies: [15609, 15683, 2]
// Exports: default

// Module 15716 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15609 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15683 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
