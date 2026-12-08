// Module ID: 5452
// Function ID: 5453
// Name: baseAssignIn
// Dependencies: [5449, 5453]

// Module 5452 (baseAssignIn)
import copyObject from "copyObject" /* 5449 */;
import keysIn from "keysIn" /* 5453 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
