// Module ID: 5504
// Function ID: 5505
// Name: baseAssignIn
// Dependencies: [5501, 5505]

// Module 5504 (baseAssignIn)
import copyObject from "copyObject" /* 5501 */;
import keysIn from "keysIn" /* 5505 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
