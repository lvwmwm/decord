// Module ID: 20137
// Function ID: 20138
// Name: react-native
// Dependencies: [20138, 2]
// Exports: getClientVersionForChangelog

// Module 20137 (react-native)
import react_native from "react-native" /* 20138 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
