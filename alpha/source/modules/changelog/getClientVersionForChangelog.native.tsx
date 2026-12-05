// Module ID: 20320
// Function ID: 20321
// Name: react-native
// Dependencies: [20321, 2]
// Exports: getClientVersionForChangelog

// Module 20320 (react-native)
import react_native from "react-native" /* 20321 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
