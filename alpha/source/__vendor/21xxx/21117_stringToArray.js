// Module ID: 21117
// Function ID: 21118
// Name: stringToArray
// Dependencies: [21116, 21118, 21119]

// Module 21117 (stringToArray)
import hasUnicode from "hasUnicode" /* 21116 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21118)(arg0);
  } else {
    tmp3 = tmp(21119)(arg0);
  }
  return tmp3;
};
