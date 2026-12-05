// Module ID: 20088
// Function ID: 20089
// Name: react-native
// Dependencies: [20089, 2]
// Exports: getClientVersionForChangelog

// Module 20088 (react-native)
import react_native from "react-native" /* 20089 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
