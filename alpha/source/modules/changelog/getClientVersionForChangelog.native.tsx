// Module ID: 20152
// Function ID: 20153
// Name: react-native
// Dependencies: [20153, 2]
// Exports: getClientVersionForChangelog

// Module 20152 (react-native)
import react_native from "react-native" /* 20153 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
