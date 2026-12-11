// Module ID: 15817
// Function ID: 15818
// Name: isOnConsole
// Dependencies: [15712, 15784, 2]
// Exports: default

// Module 15817 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15712 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15784 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
