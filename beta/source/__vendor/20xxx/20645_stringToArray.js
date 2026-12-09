// Module ID: 20645
// Function ID: 20646
// Name: stringToArray
// Dependencies: [20644, 20646, 20647]

// Module 20645 (stringToArray)
import hasUnicode from "hasUnicode" /* 20644 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20646)(arg0);
  } else {
    tmp3 = tmp(20647)(arg0);
  }
  return tmp3;
};
