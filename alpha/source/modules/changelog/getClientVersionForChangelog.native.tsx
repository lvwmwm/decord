// Module ID: 20755
// Function ID: 20756
// Name: react-native
// Dependencies: [20756, 2]
// Exports: getClientVersionForChangelog

// Module 20755 (react-native)
import react_native from "react-native" /* 20756 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
