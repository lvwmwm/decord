// Module ID: 20342
// Function ID: 20343
// Name: react-native
// Dependencies: [20343, 2]
// Exports: getClientVersionForChangelog

// Module 20342 (react-native)
import react_native from "react-native" /* 20343 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
