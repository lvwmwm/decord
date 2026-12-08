// Module ID: 7050
// Function ID: 7051
// Name: react-native
// Dependencies: [6999]
// Exports: getModuleId

// Module 7050 (react-native)
import react_nativeDefault from "react-native" /* 6999 */;


export function getModuleId() {
  let moduleId;
  if (moduleId == null) {
    const obj = react_nativeDefault;
    moduleId = obj.getModuleId();
  }
  return moduleId;
}
