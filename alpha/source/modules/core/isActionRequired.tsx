// Module ID: 5175
// Function ID: 5176
// Name: isActionRequired
// Dependencies: [5172, 5173, 2]
// Exports: default

// Module 5175 (isActionRequired)
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 5172 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5173 */;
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
