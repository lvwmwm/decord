// Module ID: 7171
// Function ID: 7172
// Name: react-native
// Dependencies: [7120]
// Exports: getModuleId

// Module 7171 (react-native)
import react_nativeDefault from "react-native" /* 7120 */;


export function getModuleId() {
  let moduleId;
  if (moduleId == null) {
    const obj = react_nativeDefault;
    moduleId = obj.getModuleId();
  }
  return moduleId;
}
