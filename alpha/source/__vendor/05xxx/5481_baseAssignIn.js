// Module ID: 5481
// Function ID: 5482
// Name: baseAssignIn
// Dependencies: [5478, 5482]

// Module 5481 (baseAssignIn)
import copyObject from "copyObject" /* 5478 */;
import keysIn from "keysIn" /* 5482 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
