// Module ID: 21022
// Function ID: 21023
// Name: stringToArray
// Dependencies: [21021, 21023, 21024]

// Module 21022 (stringToArray)
import hasUnicode from "hasUnicode" /* 21021 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21023)(arg0);
  } else {
    tmp3 = tmp(21024)(arg0);
  }
  return tmp3;
};
