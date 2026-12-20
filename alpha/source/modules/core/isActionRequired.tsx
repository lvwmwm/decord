// Module ID: 5148
// Function ID: 5149
// Name: isActionRequired
// Dependencies: [5144, 5145, 2]
// Exports: default

// Module 5148 (isActionRequired)
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 5144 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5145 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/core/isActionRequired.tsx");

export default function isActionRequired() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = LoginRequiredActionStore;
  }
  let obj2 = arg1;
  if (arg1 === undefined) {
    obj2 = UserRequiredActionStore;
  }
  let tmp = null != obj2.getAction();
  if (!tmp) {
    const _Object = Object;
    tmp = Object.keys(obj.getState()).length > 0;
  }
  return tmp;
};
