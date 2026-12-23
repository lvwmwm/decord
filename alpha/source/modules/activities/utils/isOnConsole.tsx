// Module ID: 16293
// Function ID: 16294
// Name: isOnConsole
// Dependencies: [16182, 16261, 2]
// Exports: default

// Module 16293 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16182 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16261 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
