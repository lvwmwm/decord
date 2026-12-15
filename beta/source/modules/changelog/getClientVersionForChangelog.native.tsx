// Module ID: 20353
// Function ID: 20354
// Name: react-native
// Dependencies: [20354, 2]
// Exports: getClientVersionForChangelog

// Module 20353 (react-native)
import react_native from "react-native" /* 20354 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
