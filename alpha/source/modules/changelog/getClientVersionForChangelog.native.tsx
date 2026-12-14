// Module ID: 20355
// Function ID: 20356
// Name: react-native
// Dependencies: [20356, 2]
// Exports: getClientVersionForChangelog

// Module 20355 (react-native)
import react_native from "react-native" /* 20356 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
