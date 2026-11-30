// Module ID: 4889
// Function ID: 4890
// Name: isActionRequired
// Dependencies: [4886, 4887, 2]
// Exports: default

// Module 4889 (isActionRequired)
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 4886 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 4887 */;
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
