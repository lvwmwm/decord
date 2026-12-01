// Module ID: 14947
// Function ID: 14948
// Name: isOnConsole
// Dependencies: [14909, 14910, 2]
// Exports: default

// Module 14947 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 14909 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 14910 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
