// Module ID: 19699
// Function ID: 19700
// Name: react-native
// Dependencies: [19700, 2]
// Exports: getClientVersionForChangelog

// Module 19699 (react-native)
import react_native from "react-native" /* 19700 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
