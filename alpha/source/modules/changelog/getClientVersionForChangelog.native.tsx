// Module ID: 20730
// Function ID: 20731
// Name: react-native
// Dependencies: [20731, 2]
// Exports: getClientVersionForChangelog

// Module 20730 (react-native)
import react_native from "react-native" /* 20731 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
