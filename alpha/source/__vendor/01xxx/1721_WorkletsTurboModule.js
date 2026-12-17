// Module ID: 1721
// Function ID: 1722
// Name: WorkletsTurboModule
// Dependencies: [1716, 1722]

// Module 1721 (WorkletsTurboModule)
import RuntimeKind from "RuntimeKind" /* 1716 */;
import react_nativeDefault from "react-native" /* 1722 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === RuntimeKind.RuntimeKind.ReactNative) {
  importDefaultResult = react_nativeDefault;
}

export const WorkletsTurboModule = importDefaultResult;
