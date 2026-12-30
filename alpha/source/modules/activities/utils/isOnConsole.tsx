// Module ID: 16425
// Function ID: 16426
// Name: isOnConsole
// Dependencies: [16314, 16393, 2]
// Exports: default

// Module 16425 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16314 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16393 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
