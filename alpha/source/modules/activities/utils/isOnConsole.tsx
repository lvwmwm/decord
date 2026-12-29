// Module ID: 16362
// Function ID: 16363
// Name: isOnConsole
// Dependencies: [16251, 16330, 2]
// Exports: default

// Module 16362 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16251 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16330 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
