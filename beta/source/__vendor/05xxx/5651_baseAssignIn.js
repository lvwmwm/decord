// Module ID: 5651
// Function ID: 5652
// Name: baseAssignIn
// Dependencies: [5648, 5652]

// Module 5651 (baseAssignIn)
import copyObject from "copyObject" /* 5648 */;
import keysIn from "keysIn" /* 5652 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
