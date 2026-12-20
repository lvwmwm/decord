// Module ID: 16162
// Function ID: 16163
// Name: isOnConsole
// Dependencies: [16057, 16130, 2]
// Exports: default

// Module 16162 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16057 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16130 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
