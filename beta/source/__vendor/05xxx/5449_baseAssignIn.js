// Module ID: 5449
// Function ID: 5450
// Name: baseAssignIn
// Dependencies: [5446, 5450]

// Module 5449 (baseAssignIn)
import copyObject from "copyObject" /* 5446 */;
import keysIn from "keysIn" /* 5450 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
