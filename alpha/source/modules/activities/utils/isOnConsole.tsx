// Module ID: 15660
// Function ID: 15661
// Name: isOnConsole
// Dependencies: [15553, 15627, 2]
// Exports: default

// Module 15660 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15553 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15627 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
