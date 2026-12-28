// Module ID: 21230
// Function ID: 21231
// Name: stringToArray
// Dependencies: [21229, 21231, 21232]

// Module 21230 (stringToArray)
import hasUnicode from "hasUnicode" /* 21229 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21231)(arg0);
  } else {
    tmp3 = tmp(21232)(arg0);
  }
  return tmp3;
};
