// Module ID: 1722
// Function ID: 1723
// Name: WorkletsTurboModule
// Dependencies: [1717, 1723]

// Module 1722 (WorkletsTurboModule)
import RuntimeKind from "RuntimeKind" /* 1717 */;
import react_nativeDefault from "react-native" /* 1723 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === RuntimeKind.RuntimeKind.ReactNative) {
  importDefaultResult = react_nativeDefault;
}

export const WorkletsTurboModule = importDefaultResult;
