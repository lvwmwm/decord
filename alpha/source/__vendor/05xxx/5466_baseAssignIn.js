// Module ID: 5466
// Function ID: 5467
// Name: baseAssignIn
// Dependencies: [5463, 5467]

// Module 5466 (baseAssignIn)
import copyObject from "copyObject" /* 5463 */;
import keysIn from "keysIn" /* 5467 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
