// Module ID: 1719
// Function ID: 1720
// Name: WorkletsTurboModule
// Dependencies: [1714, 1720]

// Module 1719 (WorkletsTurboModule)
import RuntimeKind from "RuntimeKind" /* 1714 */;
import react_nativeDefault from "react-native" /* 1720 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === RuntimeKind.RuntimeKind.ReactNative) {
  importDefaultResult = react_nativeDefault;
}

export const WorkletsTurboModule = importDefaultResult;
