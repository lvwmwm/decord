// Module ID: 16159
// Function ID: 16160
// Name: isOnConsole
// Dependencies: [16054, 16127, 2]
// Exports: default

// Module 16159 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16054 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16127 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
