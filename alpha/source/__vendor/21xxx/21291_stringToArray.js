// Module ID: 21291
// Function ID: 21292
// Name: stringToArray
// Dependencies: [21290, 21292, 21293]

// Module 21291 (stringToArray)
import hasUnicode from "hasUnicode" /* 21290 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21292)(arg0);
  } else {
    tmp3 = tmp(21293)(arg0);
  }
  return tmp3;
};
