// Module ID: 5899
// Function ID: 5900
// Name: baseAssignIn
// Dependencies: [5896, 5900]

// Module 5899 (baseAssignIn)
import copyObject from "copyObject" /* 5896 */;
import keysIn from "keysIn" /* 5900 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
