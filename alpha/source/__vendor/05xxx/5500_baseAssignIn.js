// Module ID: 5500
// Function ID: 5501
// Name: baseAssignIn
// Dependencies: [5497, 5501]

// Module 5500 (baseAssignIn)
import copyObject from "copyObject" /* 5497 */;
import keysIn from "keysIn" /* 5501 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
