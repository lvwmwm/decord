// Module ID: 20682
// Function ID: 20683
// Name: react-native
// Dependencies: [20683, 2]
// Exports: getClientVersionForChangelog

// Module 20682 (react-native)
import react_native from "react-native" /* 20683 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
