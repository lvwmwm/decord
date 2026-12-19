// Module ID: 21076
// Function ID: 21077
// Name: stringToArray
// Dependencies: [21075, 21077, 21078]

// Module 21076 (stringToArray)
import hasUnicode from "hasUnicode" /* 21075 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21077)(arg0);
  } else {
    tmp3 = tmp(21078)(arg0);
  }
  return tmp3;
};
