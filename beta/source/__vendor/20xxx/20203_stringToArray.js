// Module ID: 20203
// Function ID: 20204
// Name: stringToArray
// Dependencies: [20202, 20204, 20205]

// Module 20203 (stringToArray)
import hasUnicode from "hasUnicode" /* 20202 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20204)(arg0);
  } else {
    tmp3 = tmp(20205)(arg0);
  }
  return tmp3;
};
