// Module ID: 15758
// Function ID: 15759
// Name: isOnConsole
// Dependencies: [15651, 15725, 2]
// Exports: default

// Module 15758 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15651 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15725 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
