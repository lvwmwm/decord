// Module ID: 20334
// Function ID: 20335
// Name: react-native
// Dependencies: [20335, 2]
// Exports: getClientVersionForChangelog

// Module 20334 (react-native)
import react_native from "react-native" /* 20335 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
