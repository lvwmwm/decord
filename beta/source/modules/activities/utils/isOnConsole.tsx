// Module ID: 16291
// Function ID: 16292
// Name: isOnConsole
// Dependencies: [16180, 16259, 2]
// Exports: default

// Module 16291 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16180 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16259 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
