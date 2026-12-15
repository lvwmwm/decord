// Module ID: 7104
// Function ID: 7105
// Name: react-native
// Dependencies: [7053]
// Exports: getModuleId

// Module 7104 (react-native)
import react_nativeDefault from "react-native" /* 7053 */;


export function getModuleId() {
  let moduleId;
  if (moduleId == null) {
    const obj = react_nativeDefault;
    moduleId = obj.getModuleId();
  }
  return moduleId;
}
