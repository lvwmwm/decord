// Module ID: 20768
// Function ID: 20769
// Name: react-native
// Dependencies: [20769, 2]
// Exports: getClientVersionForChangelog

// Module 20768 (react-native)
import react_native from "react-native" /* 20769 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
