// Module ID: 15849
// Function ID: 15850
// Name: isOnConsole
// Dependencies: [15744, 15816, 2]
// Exports: default

// Module 15849 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15744 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15816 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
