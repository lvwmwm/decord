// Module ID: 20762
// Function ID: 20763
// Name: react-native
// Dependencies: [20763, 2]
// Exports: getClientVersionForChangelog

// Module 20762 (react-native)
import react_native from "react-native" /* 20763 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
