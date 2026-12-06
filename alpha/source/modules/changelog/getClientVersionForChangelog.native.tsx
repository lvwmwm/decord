// Module ID: 20089
// Function ID: 20090
// Name: react-native
// Dependencies: [20090, 2]
// Exports: getClientVersionForChangelog

// Module 20089 (react-native)
import react_native from "react-native" /* 20090 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
