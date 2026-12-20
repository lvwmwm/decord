// Module ID: 20557
// Function ID: 20558
// Name: react-native
// Dependencies: [20558, 2]
// Exports: getClientVersionForChangelog

// Module 20557 (react-native)
import react_native from "react-native" /* 20558 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
