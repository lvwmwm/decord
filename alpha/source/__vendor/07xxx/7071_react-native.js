// Module ID: 7071
// Function ID: 7072
// Name: react-native
// Dependencies: [7020]
// Exports: getModuleId

// Module 7071 (react-native)
import react_nativeDefault from "react-native" /* 7020 */;


export function getModuleId() {
  let moduleId;
  if (moduleId == null) {
    const obj = react_nativeDefault;
    moduleId = obj.getModuleId();
  }
  return moduleId;
}
