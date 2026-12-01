// Module ID: 20204
// Function ID: 20205
// Name: stringToArray
// Dependencies: [20203, 20205, 20206]

// Module 20204 (stringToArray)
import hasUnicode from "hasUnicode" /* 20203 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20205)(arg0);
  } else {
    tmp3 = tmp(20206)(arg0);
  }
  return tmp3;
};
