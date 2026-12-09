// Module ID: 1718
// Function ID: 1719
// Name: WorkletsTurboModule
// Dependencies: [1713, 1719]

// Module 1718 (WorkletsTurboModule)
import RuntimeKind from "RuntimeKind" /* 1713 */;
import react_nativeDefault from "react-native" /* 1719 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === RuntimeKind.RuntimeKind.ReactNative) {
  importDefaultResult = react_nativeDefault;
}

export const WorkletsTurboModule = importDefaultResult;
