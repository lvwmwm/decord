// Module ID: 5100
// Function ID: 5101
// Name: react-native
// Dependencies: [5101, 2]
// Exports: getUserId, setUserId

// Module 5100 (react-native)
import react_nativeDefault from "react-native" /* 5101 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_database/system/StartupData.native.tsx");

export function getUserId() {
  const obj = react_nativeDefault;
  const userId = obj.getConstants().userId;
  let tmp = null;
  if (null != userId) {
    tmp = userId;
  }
  return tmp;
}
export function setUserId(id) {
  const obj = react_nativeDefault;
  obj.setUserId(id);
}
