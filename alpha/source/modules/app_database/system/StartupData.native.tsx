// Module ID: 5196
// Function ID: 5197
// Name: react-native
// Dependencies: [5197, 2]
// Exports: getUserId, setUserId

// Module 5196 (react-native)
import react_nativeDefault from "react-native" /* 5197 */;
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
