// Module ID: 15848
// Function ID: 15849
// Name: isOnConsole
// Dependencies: [15743, 15815, 2]
// Exports: default

// Module 15848 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15743 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15815 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
