// Module ID: 20480
// Function ID: 20481
// Name: react-native
// Dependencies: [20481, 2]
// Exports: getClientVersionForChangelog

// Module 20480 (react-native)
import react_native from "react-native" /* 20481 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
