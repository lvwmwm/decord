// Module ID: 7103
// Function ID: 7104
// Name: react-native
// Dependencies: [7052]
// Exports: getModuleId

// Module 7103 (react-native)
import react_nativeDefault from "react-native" /* 7052 */;


export function getModuleId() {
  let moduleId;
  if (moduleId == null) {
    const obj = react_nativeDefault;
    moduleId = obj.getModuleId();
  }
  return moduleId;
}
