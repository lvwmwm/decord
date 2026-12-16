// Module ID: 5571
// Function ID: 5572
// Name: baseAssignIn
// Dependencies: [5568, 5572]

// Module 5571 (baseAssignIn)
import copyObject from "copyObject" /* 5568 */;
import keysIn from "keysIn" /* 5572 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
