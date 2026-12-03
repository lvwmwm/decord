// Module ID: 15519
// Function ID: 15520
// Name: isOnConsole
// Dependencies: [15413, 15486, 2]
// Exports: default

// Module 15519 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15413 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15486 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
