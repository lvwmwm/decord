// Module ID: 20287
// Function ID: 20288
// Name: react-native
// Dependencies: [20288, 2]
// Exports: getClientVersionForChangelog

// Module 20287 (react-native)
import react_native from "react-native" /* 20288 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
