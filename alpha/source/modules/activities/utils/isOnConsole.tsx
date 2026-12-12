// Module ID: 15844
// Function ID: 15845
// Name: isOnConsole
// Dependencies: [15739, 15811, 2]
// Exports: default

// Module 15844 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15739 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15811 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
