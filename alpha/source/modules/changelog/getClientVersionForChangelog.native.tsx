// Module ID: 20701
// Function ID: 20702
// Name: react-native
// Dependencies: [20702, 2]
// Exports: getClientVersionForChangelog

// Module 20701 (react-native)
import react_native from "react-native" /* 20702 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
