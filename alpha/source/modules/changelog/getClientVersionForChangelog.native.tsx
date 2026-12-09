// Module ID: 20208
// Function ID: 20209
// Name: react-native
// Dependencies: [20209, 2]
// Exports: getClientVersionForChangelog

// Module 20208 (react-native)
import react_native from "react-native" /* 20209 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
