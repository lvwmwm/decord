// Module ID: 1717
// Function ID: 1718
// Name: WorkletsTurboModule
// Dependencies: [1712, 1718]

// Module 1717 (WorkletsTurboModule)
import RuntimeKind from "RuntimeKind" /* 1712 */;
import react_nativeDefault from "react-native" /* 1718 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === RuntimeKind.RuntimeKind.ReactNative) {
  importDefaultResult = react_nativeDefault;
}

export const WorkletsTurboModule = importDefaultResult;
