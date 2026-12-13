// Module ID: 15845
// Function ID: 15846
// Name: isOnConsole
// Dependencies: [15740, 15812, 2]
// Exports: default

// Module 15845 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15740 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15812 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
