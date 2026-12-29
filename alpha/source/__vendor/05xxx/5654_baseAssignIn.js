// Module ID: 5654
// Function ID: 5655
// Name: baseAssignIn
// Dependencies: [5651, 5655]

// Module 5654 (baseAssignIn)
import copyObject from "copyObject" /* 5651 */;
import keysIn from "keysIn" /* 5655 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
