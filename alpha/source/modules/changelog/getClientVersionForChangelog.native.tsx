// Module ID: 20685
// Function ID: 20686
// Name: react-native
// Dependencies: [20686, 2]
// Exports: getClientVersionForChangelog

// Module 20685 (react-native)
import react_native from "react-native" /* 20686 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
