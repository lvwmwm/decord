// Module ID: 19755
// Function ID: 19756
// Name: react-native
// Dependencies: [19756, 2]
// Exports: getClientVersionForChangelog

// Module 19755 (react-native)
import react_native from "react-native" /* 19756 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
