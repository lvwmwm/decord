// Module ID: 15004
// Function ID: 15005
// Name: isOnConsole
// Dependencies: [14966, 14967, 2]
// Exports: default

// Module 15004 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 14966 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 14967 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
