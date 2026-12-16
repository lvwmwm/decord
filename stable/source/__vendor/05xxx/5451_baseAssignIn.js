// Module ID: 5451
// Function ID: 5452
// Name: baseAssignIn
// Dependencies: [5448, 5452]

// Module 5451 (baseAssignIn)
import copyObject from "copyObject" /* 5448 */;
import keysIn from "keysIn" /* 5452 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
