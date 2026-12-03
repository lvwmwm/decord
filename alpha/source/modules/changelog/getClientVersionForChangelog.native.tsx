// Module ID: 20244
// Function ID: 20245
// Name: react-native
// Dependencies: [20245, 2]
// Exports: getClientVersionForChangelog

// Module 20244 (react-native)
import react_native from "react-native" /* 20245 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
