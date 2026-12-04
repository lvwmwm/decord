// Module ID: 15005
// Function ID: 15006
// Name: isOnConsole
// Dependencies: [14967, 14968, 2]
// Exports: default

// Module 15005 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 14967 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 14968 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
