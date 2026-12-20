// Module ID: 20354
// Function ID: 20355
// Name: react-native
// Dependencies: [20355, 2]
// Exports: getClientVersionForChangelog

// Module 20354 (react-native)
import react_native from "react-native" /* 20355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
