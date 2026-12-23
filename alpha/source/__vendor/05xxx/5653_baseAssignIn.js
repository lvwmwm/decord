// Module ID: 5653
// Function ID: 5654
// Name: baseAssignIn
// Dependencies: [5650, 5654]

// Module 5653 (baseAssignIn)
import copyObject from "copyObject" /* 5650 */;
import keysIn from "keysIn" /* 5654 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
