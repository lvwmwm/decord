// Module ID: 5554
// Function ID: 5555
// Name: baseAssignIn
// Dependencies: [5551, 5555]

// Module 5554 (baseAssignIn)
import copyObject from "copyObject" /* 5551 */;
import keysIn from "keysIn" /* 5555 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
