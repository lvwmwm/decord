// Module ID: 5577
// Function ID: 5578
// Name: baseAssignIn
// Dependencies: [5574, 5578]

// Module 5577 (baseAssignIn)
import copyObject from "copyObject" /* 5574 */;
import keysIn from "keysIn" /* 5578 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
