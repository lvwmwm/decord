// Module ID: 20867
// Function ID: 20868
// Name: stringToArray
// Dependencies: [20866, 20868, 20869]

// Module 20867 (stringToArray)
import hasUnicode from "hasUnicode" /* 20866 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20868)(arg0);
  } else {
    tmp3 = tmp(20869)(arg0);
  }
  return tmp3;
};
