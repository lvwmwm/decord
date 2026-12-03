// Module ID: 5417
// Function ID: 5418
// Name: baseAssignIn
// Dependencies: [5414, 5418]

// Module 5417 (baseAssignIn)
import copyObject from "copyObject" /* 5414 */;
import keysIn from "keysIn" /* 5418 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
