// Module ID: 20313
// Function ID: 20314
// Name: react-native
// Dependencies: [20314, 2]
// Exports: getClientVersionForChangelog

// Module 20313 (react-native)
import react_native from "react-native" /* 20314 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
