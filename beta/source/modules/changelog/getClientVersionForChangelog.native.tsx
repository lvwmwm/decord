// Module ID: 20128
// Function ID: 20129
// Name: react-native
// Dependencies: [20129, 2]
// Exports: getClientVersionForChangelog

// Module 20128 (react-native)
import react_native from "react-native" /* 20129 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
