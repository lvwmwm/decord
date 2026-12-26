// Module ID: 20702
// Function ID: 20703
// Name: react-native
// Dependencies: [20703, 2]
// Exports: getClientVersionForChangelog

// Module 20702 (react-native)
import react_native from "react-native" /* 20703 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
