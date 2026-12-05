// Module ID: 20595
// Function ID: 20596
// Name: stringToArray
// Dependencies: [20594, 20596, 20597]

// Module 20595 (stringToArray)
import hasUnicode from "hasUnicode" /* 20594 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20596)(arg0);
  } else {
    tmp3 = tmp(20597)(arg0);
  }
  return tmp3;
};
