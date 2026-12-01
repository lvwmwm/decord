// Module ID: 19698
// Function ID: 19699
// Name: react-native
// Dependencies: [19699, 2]
// Exports: getClientVersionForChangelog

// Module 19698 (react-native)
import react_native from "react-native" /* 19699 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
