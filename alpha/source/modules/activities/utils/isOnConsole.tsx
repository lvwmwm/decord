// Module ID: 16167
// Function ID: 16168
// Name: isOnConsole
// Dependencies: [16062, 16135, 2]
// Exports: default

// Module 16167 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16062 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16135 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
