// Module ID: 1720
// Function ID: 1721
// Name: WorkletsTurboModule
// Dependencies: [1715, 1721]

// Module 1720 (WorkletsTurboModule)
import RuntimeKind from "RuntimeKind" /* 1715 */;
import react_nativeDefault from "react-native" /* 1721 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === RuntimeKind.RuntimeKind.ReactNative) {
  importDefaultResult = react_nativeDefault;
}

export const WorkletsTurboModule = importDefaultResult;
