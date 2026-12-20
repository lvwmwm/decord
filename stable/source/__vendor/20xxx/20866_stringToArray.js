// Module ID: 20866
// Function ID: 20867
// Name: stringToArray
// Dependencies: [20865, 20867, 20868]

// Module 20866 (stringToArray)
import hasUnicode from "hasUnicode" /* 20865 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20867)(arg0);
  } else {
    tmp3 = tmp(20868)(arg0);
  }
  return tmp3;
};
