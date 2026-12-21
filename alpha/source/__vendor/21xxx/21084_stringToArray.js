// Module ID: 21084
// Function ID: 21085
// Name: stringToArray
// Dependencies: [21083, 21085, 21086]

// Module 21084 (stringToArray)
import hasUnicode from "hasUnicode" /* 21083 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21085)(arg0);
  } else {
    tmp3 = tmp(21086)(arg0);
  }
  return tmp3;
};
