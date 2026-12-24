// Module ID: 16303
// Function ID: 16304
// Name: isOnConsole
// Dependencies: [16192, 16271, 2]
// Exports: default

// Module 16303 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16192 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16271 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
