// Module ID: 15978
// Function ID: 15979
// Name: isOnConsole
// Dependencies: [15872, 15945, 2]
// Exports: default

// Module 15978 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15872 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15945 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
