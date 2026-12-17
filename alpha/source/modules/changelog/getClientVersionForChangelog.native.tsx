// Module ID: 20514
// Function ID: 20515
// Name: react-native
// Dependencies: [20515, 2]
// Exports: getClientVersionForChangelog

// Module 20514 (react-native)
import react_native from "react-native" /* 20515 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
