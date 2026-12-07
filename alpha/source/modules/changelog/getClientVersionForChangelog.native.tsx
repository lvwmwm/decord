// Module ID: 20139
// Function ID: 20140
// Name: react-native
// Dependencies: [20140, 2]
// Exports: getClientVersionForChangelog

// Module 20139 (react-native)
import react_native from "react-native" /* 20140 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
