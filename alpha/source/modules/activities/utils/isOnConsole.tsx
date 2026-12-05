// Module ID: 15590
// Function ID: 15591
// Name: isOnConsole
// Dependencies: [15484, 15557, 2]
// Exports: default

// Module 15590 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15484 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15557 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
