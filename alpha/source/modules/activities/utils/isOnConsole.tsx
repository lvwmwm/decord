// Module ID: 16304
// Function ID: 16305
// Name: isOnConsole
// Dependencies: [16193, 16272, 2]
// Exports: default

// Module 16304 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16193 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16272 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
